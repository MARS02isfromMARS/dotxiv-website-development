import { del, get } from '@vercel/blob'
import { and, eq, or } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { friendship, profilePhoto, user } from '@/lib/db/schema'

const MAX_PHOTO_SIZE = 4 * 1024 * 1024
const supportedImageTypes = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
} as const

function profileImageUrl(userId: string) {
  return `/api/account/profile?user=${encodeURIComponent(userId)}`
}

function hasValidImageSignature(fileType: string, bytes: Uint8Array) {
  if (fileType === 'image/jpeg') return bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff
  if (fileType === 'image/png') {
    return bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47
      && bytes[4] === 0x0d && bytes[5] === 0x0a && bytes[6] === 0x1a && bytes[7] === 0x0a
  }
  if (fileType === 'image/webp') {
    return String.fromCharCode(...bytes.slice(0, 4)) === 'RIFF'
      && String.fromCharCode(...bytes.slice(8, 12)) === 'WEBP'
  }
  return false
}

function isOwnedLegacyPhoto(pathname: string, userId: string) {
  const prefix = `profiles/${userId}/`
  return pathname.startsWith(prefix) && /^[a-f0-9-]+\.(?:jpg|png|webp)$/i.test(pathname.slice(prefix.length))
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (!origin) return false
  try {
    const originHost = new URL(origin).host
    const forwardedHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim()
    const host = forwardedHost || request.headers.get('host') || request.nextUrl.host
    return originHost === host || originHost === request.nextUrl.host
  } catch {
    return false
  }
}

async function canViewPhoto(viewerId: string, ownerId: string) {
  if (viewerId === ownerId) return true
  const [relationship] = await db
    .select({ id: friendship.id })
    .from(friendship)
    .where(and(
      or(
        and(eq(friendship.userId, viewerId), eq(friendship.friendId, ownerId)),
        and(eq(friendship.userId, ownerId), eq(friendship.friendId, viewerId)),
      ),
      or(eq(friendship.status, 'accepted'), eq(friendship.status, 'pending')),
    ))
    .limit(1)
  return Boolean(relationship)
}

export async function POST(request: NextRequest) {
  if (!isSameOrigin(request)) {
    return NextResponse.json({ success: false, message: 'This profile update request is not allowed.' }, { status: 403 })
  }

  const session = await auth.api.getSession({ headers: request.headers })
  if (!session?.user) return NextResponse.json({ success: false, message: 'Please sign in again to update your profile.' }, { status: 401 })

  const contentLength = Number(request.headers.get('content-length'))
  if (Number.isFinite(contentLength) && contentLength > MAX_PHOTO_SIZE + 128 * 1024) {
    return NextResponse.json({ success: false, message: 'Choose an image that is 4 MB or smaller.' }, { status: 413 })
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json({ success: false, message: 'We could not read the profile form.' }, { status: 400 })
  }

  const nameEntry = formData.get('name')
  const name = typeof nameEntry === 'string' ? nameEntry.trim() : ''
  const removePhoto = formData.get('removePhoto') === 'true'
  const photoEntry = formData.get('photo')
  const photo = photoEntry instanceof File && photoEntry.size > 0 ? photoEntry : null

  if (name.length < 2 || name.length > 60) {
    return NextResponse.json({ success: false, message: 'Use a name between 2 and 60 characters.' }, { status: 400 })
  }
  if (photoEntry !== null && typeof photoEntry !== 'string' && !(photoEntry instanceof File)) {
    return NextResponse.json({ success: false, message: 'Choose a supported image file.' }, { status: 400 })
  }
  if (photoEntry instanceof File && photoEntry.size === 0) {
    return NextResponse.json({ success: false, message: 'The selected image is empty.' }, { status: 400 })
  }
  if (photo && photo.size > MAX_PHOTO_SIZE) {
    return NextResponse.json({ success: false, message: 'Choose an image that is 4 MB or smaller.' }, { status: 413 })
  }
  if (photo && removePhoto) {
    return NextResponse.json({ success: false, message: 'Choose a photo or remove the current one, not both.' }, { status: 400 })
  }

  const [currentProfile] = await db
    .select({ image: user.image })
    .from(user)
    .where(eq(user.id, session.user.id))
    .limit(1)

  if (!currentProfile) return NextResponse.json({ success: false, message: 'Your profile could not be found.' }, { status: 404 })

  let image = currentProfile.image

  try {
    if (photo) {
      if (!(photo.type in supportedImageTypes)) {
        return NextResponse.json({ success: false, message: 'Use a JPG, PNG, or WebP image.' }, { status: 400 })
      }

      const bytes = new Uint8Array(await photo.slice(0, 12).arrayBuffer())
      if (!hasValidImageSignature(photo.type, bytes)) {
        return NextResponse.json({ success: false, message: 'That file does not appear to be a valid image.' }, { status: 400 })
      }

      const data = Buffer.from(await photo.arrayBuffer())
      const updatedAt = new Date()
      // Photos live in Postgres because the Blob store is full; this also keeps avatars private and fast to serve.
      await db
        .insert(profilePhoto)
        .values({ userId: session.user.id, data, contentType: photo.type, updatedAt })
        .onConflictDoUpdate({
          target: profilePhoto.userId,
          set: { data, contentType: photo.type, updatedAt },
        })
      image = profileImageUrl(session.user.id)
    } else if (removePhoto) {
      await db.delete(profilePhoto).where(eq(profilePhoto.userId, session.user.id))
      image = null
    }

    await db.update(user).set({ name, image, updatedAt: new Date() }).where(eq(user.id, session.user.id))
  } catch (error) {
    console.error('Profile save failed', error)
    return NextResponse.json({ success: false, message: 'We could not save your profile. Please try again.' }, { status: 500 })
  }

  if (currentProfile.image && currentProfile.image !== image && isOwnedLegacyPhoto(currentProfile.image, session.user.id)) {
    await del(currentProfile.image).catch(() => undefined)
  }

  revalidatePath('/account')
  revalidatePath('/')
  return NextResponse.json(
    { success: true, message: 'Your profile has been saved.' },
    { headers: { 'Cache-Control': 'no-store' } },
  )
}

export async function GET(request: NextRequest) {
  const session = await auth.api.getSession({ headers: request.headers })
  if (!session?.user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const requestedUserId = request.nextUrl.searchParams.get('user')
  const pathname = request.nextUrl.searchParams.get('pathname')

  let ownerId: string | null = null
  let legacyPath: string | null = null

  if (requestedUserId) {
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(requestedUserId)) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    ownerId = requestedUserId
  } else if (pathname) {
    const match = pathname.match(/^profiles\/([A-Za-z0-9_-]{1,128})\/([a-f0-9-]{36})\.(jpg|png|webp)$/i)
    if (!match) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    ownerId = match[1]
    legacyPath = pathname
  } else {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  if (!(await canViewPhoto(session.user.id, ownerId))) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  const baseHeaders = {
    'Cache-Control': 'private, no-cache',
    Vary: 'Cookie',
    'Cross-Origin-Resource-Policy': 'same-origin',
    'X-Content-Type-Options': 'nosniff',
  }

  try {
    const [photo] = await db
      .select({ data: profilePhoto.data, contentType: profilePhoto.contentType, updatedAt: profilePhoto.updatedAt })
      .from(profilePhoto)
      .where(eq(profilePhoto.userId, ownerId))
      .limit(1)

    if (photo) {
      const etag = `"${photo.updatedAt.getTime()}-${photo.data.length}"`
      if (request.headers.get('if-none-match') === etag) {
        return new NextResponse(null, { status: 304, headers: { ...baseHeaders, ETag: etag } })
      }
      return new NextResponse(new Uint8Array(photo.data), {
        headers: {
          ...baseHeaders,
          'Content-Type': photo.contentType,
          'Content-Length': String(photo.data.length),
          ETag: etag,
        },
      })
    }

    // Older accounts stored their avatar in Vercel Blob; serve those until they upload a new one.
    const [owner] = await db
      .select({ image: user.image })
      .from(user)
      .where(eq(user.id, ownerId))
      .limit(1)

    const blobPath = legacyPath ?? (owner?.image?.startsWith('profiles/') ? owner.image : null)
    if (!blobPath || !isOwnedLegacyPhoto(blobPath, ownerId)) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 })
    }

    const result = await get(blobPath, {
      access: 'private',
      ifNoneMatch: request.headers.get('if-none-match') ?? undefined,
    })
    if (!result) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    if (result.statusCode === 304) {
      return new NextResponse(null, { status: 304, headers: { ...baseHeaders, ETag: result.blob.etag } })
    }

    return new NextResponse(result.stream, {
      headers: {
        ...baseHeaders,
        'Content-Type': result.blob.contentType || 'image/jpeg',
        'Content-Length': String(result.blob.size),
        ETag: result.blob.etag,
      },
    })
  } catch {
    return NextResponse.json({ error: 'Unable to serve profile image' }, { status: 500 })
  }
}
