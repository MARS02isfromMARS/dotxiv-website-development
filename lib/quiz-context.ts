import 'server-only'
import { and, asc, eq } from 'drizzle-orm'
import { headers } from 'next/headers'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { friendship, user } from '@/lib/db/schema'
import type { FriendOption } from '@/lib/social-types'

export async function getQuizSocialContext(): Promise<{ signedIn: boolean; friends: FriendOption[] }> {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return { signedIn: false, friends: [] }

  const friends = await db
    .select({ id: user.id, name: user.name, image: user.image })
    .from(friendship)
    .innerJoin(user, eq(friendship.friendId, user.id))
    .where(and(eq(friendship.userId, session.user.id), eq(friendship.status, 'accepted')))
    .orderBy(asc(user.name))

  return { signedIn: true, friends }
}
