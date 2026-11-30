import type { Metadata } from 'next'
import { and, desc, eq, ne } from 'drizzle-orm'
import { alias } from 'drizzle-orm/pg-core'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { AccountDashboard } from '@/components/account-dashboard'
import { SiteHeader } from '@/components/site-header'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { friendship, quizInvitation, user } from '@/lib/db/schema'
import type { FriendOption, FriendRequestCard, QuizInvitationCard, SentQuizInvitationCard } from '@/lib/social-types'

export const metadata: Metadata = {
  title: 'Your account',
  description: 'Edit your DotXiv profile, manage friends, and respond to astronomy test challenges.',
  robots: { index: false, follow: false },
}

export default async function AccountPage() {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect('/sign-in')

  const userId = session.user.id
  const friendProfile = alias(user, 'friend_profile')
  const requestSender = alias(user, 'request_sender')
  const requestRecipient = alias(user, 'request_recipient')
  const challengeSender = alias(user, 'challenge_sender')
  const challengeRecipient = alias(user, 'challenge_recipient')

  const [profileRows, friendRows, incomingRequestRows, outgoingRequestRows, receivedChallengeRows, sentChallengeRows] = await Promise.all([
    db.select({ name: user.name, email: user.email, image: user.image }).from(user).where(eq(user.id, userId)).limit(1),
    db.select({ id: friendProfile.id, name: friendProfile.name, image: friendProfile.image })
      .from(friendship)
      .innerJoin(friendProfile, eq(friendship.friendId, friendProfile.id))
      .where(and(eq(friendship.userId, userId), eq(friendship.status, 'accepted')))
      .orderBy(friendProfile.name),
    db.select({ requestId: friendship.id, id: requestSender.id, name: requestSender.name, image: requestSender.image, email: requestSender.email })
      .from(friendship)
      .innerJoin(requestSender, eq(friendship.userId, requestSender.id))
      .where(and(eq(friendship.friendId, userId), eq(friendship.status, 'pending')))
      .orderBy(desc(friendship.createdAt)),
    db.select({ requestId: friendship.id, id: requestRecipient.id, name: requestRecipient.name, image: requestRecipient.image, email: requestRecipient.email })
      .from(friendship)
      .innerJoin(requestRecipient, eq(friendship.friendId, requestRecipient.id))
      .where(and(eq(friendship.userId, userId), eq(friendship.status, 'pending')))
      .orderBy(desc(friendship.createdAt)),
    db.select({
      id: quizInvitation.id,
      quizType: quizInvitation.quizType,
      score: quizInvitation.score,
      recipientScore: quizInvitation.recipientScore,
      totalQuestions: quizInvitation.totalQuestions,
      status: quizInvitation.status,
      playerName: challengeSender.name,
      playerImage: challengeSender.image,
    })
      .from(quizInvitation)
      .innerJoin(challengeSender, eq(quizInvitation.userId, challengeSender.id))
      .where(and(eq(quizInvitation.recipientId, userId), ne(quizInvitation.status, 'declined')))
      .orderBy(desc(quizInvitation.createdAt))
      .limit(30),
    db.select({
      id: quizInvitation.id,
      quizType: quizInvitation.quizType,
      score: quizInvitation.score,
      recipientScore: quizInvitation.recipientScore,
      totalQuestions: quizInvitation.totalQuestions,
      status: quizInvitation.status,
      friendName: challengeRecipient.name,
      friendImage: challengeRecipient.image,
    })
      .from(quizInvitation)
      .innerJoin(challengeRecipient, eq(quizInvitation.recipientId, challengeRecipient.id))
      .where(and(eq(quizInvitation.userId, userId), ne(quizInvitation.status, 'declined')))
      .orderBy(desc(quizInvitation.createdAt))
      .limit(30),
  ])

  const profile = profileRows[0]
  if (!profile) redirect('/sign-in')

  return (
    <>
      <SiteHeader />
      <main className="account-page">
        <AccountDashboard
          profile={profile}
          friends={friendRows as FriendOption[]}
          incomingRequests={incomingRequestRows as FriendRequestCard[]}
          outgoingRequests={outgoingRequestRows as FriendRequestCard[]}
          receivedChallenges={receivedChallengeRows as QuizInvitationCard[]}
          sentChallenges={sentChallengeRows as SentQuizInvitationCard[]}
        />
      </main>
    </>
  )
}
