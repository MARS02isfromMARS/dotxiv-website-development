'use server'

import { and, eq, or, sql } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { friendship, quizInvitation, user } from '@/lib/db/schema'

async function getUserId() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) throw new Error('Unauthorized')
  return session.user.id
}

function isId(value: unknown): value is string {
  return typeof value === 'string' && value.length > 0 && value.length <= 128
}

export async function updateProfile(nameValue: unknown, imageValue: unknown) {
  const userId = await getUserId()
  const name = typeof nameValue === 'string' ? nameValue.trim() : ''
  const imageUrl = typeof imageValue === 'string' ? imageValue.trim() : ''

  if (name.length < 2 || name.length > 60) {
    return { success: false, message: 'Use a name between 2 and 60 characters.' }
  }

  let image: string | null = null
  if (imageUrl) {
    if (imageUrl.length > 2048) {
      return { success: false, message: 'The profile picture URL is too long.' }
    }
    try {
      const parsed = new URL(imageUrl)
      if (parsed.protocol !== 'https:' || parsed.username || parsed.password) throw new Error('Invalid image URL')
      image = parsed.toString()
    } catch {
      return { success: false, message: 'Enter a valid HTTPS image URL, or leave it blank.' }
    }
  }

  await db.update(user).set({ name, image, updatedAt: new Date() }).where(eq(user.id, userId))
  revalidatePath('/account')
  revalidatePath('/')
  return { success: true, message: 'Your profile has been saved.' }
}

export async function sendFriendRequest(emailValue: unknown) {
  const userId = await getUserId()
  const email = typeof emailValue === 'string' ? emailValue.trim().toLocaleLowerCase('en') : ''

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: 'Enter a valid email address.' }
  }

  const [target] = await db
    .select({ id: user.id })
    .from(user)
    .where(sql`lower(${user.email}) = ${email}`)
    .limit(1)

  if (!target) return { success: false, message: 'No DotXiv account matches that email yet.' }
  if (target.id === userId) return { success: false, message: 'You cannot add your own account.' }

  const existing = await db
    .select({ userId: friendship.userId, status: friendship.status })
    .from(friendship)
    .where(or(
      and(eq(friendship.userId, userId), eq(friendship.friendId, target.id)),
      and(eq(friendship.userId, target.id), eq(friendship.friendId, userId)),
    ))
    .limit(1)

  if (existing[0]?.status === 'accepted') {
    return { success: false, message: 'You are already friends.' }
  }
  if (existing[0]?.status === 'pending') {
    return {
      success: false,
      message: existing[0].userId === userId
        ? 'Your friend request is already waiting for a response.'
        : 'This person has already sent you a request. Accept it below.',
    }
  }

  const [created] = await db
    .insert(friendship)
    .values({ id: crypto.randomUUID(), userId, friendId: target.id, status: 'pending' })
    .onConflictDoNothing()
    .returning({ id: friendship.id })

  if (!created) return { success: false, message: 'A request already exists between these accounts.' }

  revalidatePath('/account')
  return { success: true, message: 'Friend request sent.' }
}

export async function respondToFriendRequest(requestIdValue: unknown, responseValue: unknown) {
  const userId = await getUserId()
  if (!isId(requestIdValue) || (responseValue !== 'accept' && responseValue !== 'decline')) {
    return { success: false, message: 'That friend request is not available.' }
  }

  const [request] = await db
    .select({ id: friendship.id, requesterId: friendship.userId })
    .from(friendship)
    .where(and(
      eq(friendship.id, requestIdValue),
      eq(friendship.friendId, userId),
      eq(friendship.status, 'pending'),
    ))
    .limit(1)

  if (!request) return { success: false, message: 'That friend request is no longer available.' }

  if (responseValue === 'accept') {
    await db.transaction(async (tx) => {
      await tx
        .update(friendship)
        .set({ status: 'accepted' })
        .where(and(eq(friendship.id, request.id), eq(friendship.friendId, userId), eq(friendship.status, 'pending')))
      await tx
        .insert(friendship)
        .values({ id: crypto.randomUUID(), userId, friendId: request.requesterId, status: 'accepted' })
        .onConflictDoNothing()
    })
  } else {
    await db
      .update(friendship)
      .set({ status: 'declined' })
      .where(and(eq(friendship.id, request.id), eq(friendship.friendId, userId), eq(friendship.status, 'pending')))
  }

  revalidatePath('/account')
  return { success: true, message: responseValue === 'accept' ? 'Friend request accepted.' : 'Friend request declined.' }
}

export async function sendQuizInvitation(
  recipientIdValue: unknown,
  quizTypeValue: unknown,
  scoreValue: unknown,
) {
  const userId = await getUserId()
  if (
    !isId(recipientIdValue) ||
    (quizTypeValue !== 'constellation' && quizTypeValue !== 'messier') ||
    typeof scoreValue !== 'number' ||
    !Number.isInteger(scoreValue) ||
    scoreValue < 0 ||
    scoreValue > 10
  ) {
    return { success: false, message: 'This challenge could not be sent.' }
  }

  const [acceptedFriendship] = await db
    .select({ id: friendship.id })
    .from(friendship)
    .where(and(
      eq(friendship.userId, userId),
      eq(friendship.friendId, recipientIdValue),
      eq(friendship.status, 'accepted'),
    ))
    .limit(1)

  if (!acceptedFriendship) return { success: false, message: 'Add this person as a friend before challenging them.' }

  await db.insert(quizInvitation).values({
    id: crypto.randomUUID(),
    userId,
    recipientId: recipientIdValue,
    quizType: quizTypeValue,
    score: scoreValue,
    totalQuestions: 10,
    status: 'pending',
  })

  revalidatePath('/account')
  return { success: true, message: 'Challenge sent. Your friend can accept it from their account.' }
}

export async function respondToQuizInvitation(invitationIdValue: unknown, responseValue: unknown) {
  const userId = await getUserId()
  if (!isId(invitationIdValue) || (responseValue !== 'accept' && responseValue !== 'decline')) {
    return { success: false, message: 'That challenge is not available.' }
  }

  const [invitation] = await db
    .select({ id: quizInvitation.id, quizType: quizInvitation.quizType })
    .from(quizInvitation)
    .where(and(
      eq(quizInvitation.id, invitationIdValue),
      eq(quizInvitation.recipientId, userId),
      eq(quizInvitation.status, 'pending'),
    ))
    .limit(1)

  if (!invitation) return { success: false, message: 'That challenge is no longer available.' }

  await db
    .update(quizInvitation)
    .set({ status: responseValue === 'accept' ? 'accepted' : 'declined' })
    .where(and(
      eq(quizInvitation.id, invitation.id),
      eq(quizInvitation.recipientId, userId),
      eq(quizInvitation.status, 'pending'),
    ))

  revalidatePath('/account')
  const path = invitation.quizType === 'constellation' ? '/constellations' : '/messier'
  return {
    success: true,
    message: responseValue === 'accept' ? 'Challenge accepted.' : 'Challenge declined.',
    ...(responseValue === 'accept' ? { href: `${path}?challenge=${encodeURIComponent(invitation.id)}` } : {}),
  }
}

export async function recordQuizChallengeResult(
  invitationIdValue: unknown,
  quizTypeValue: unknown,
  scoreValue: unknown,
) {
  const userId = await getUserId()
  if (
    !isId(invitationIdValue) ||
    (quizTypeValue !== 'constellation' && quizTypeValue !== 'messier') ||
    typeof scoreValue !== 'number' ||
    !Number.isInteger(scoreValue) ||
    scoreValue < 0 ||
    scoreValue > 10
  ) {
    return { success: false, message: 'This challenge score could not be recorded.' }
  }

  const [updated] = await db
    .update(quizInvitation)
    .set({ recipientScore: scoreValue, status: 'completed' })
    .where(and(
      eq(quizInvitation.id, invitationIdValue),
      eq(quizInvitation.recipientId, userId),
      eq(quizInvitation.quizType, quizTypeValue),
      eq(quizInvitation.status, 'accepted'),
    ))
    .returning({ id: quizInvitation.id })

  if (!updated) return { success: false, message: 'This challenge has already been completed or is no longer active.' }

  revalidatePath('/account')
  return { success: true, message: 'Your score has been shared with your friend.' }
}
