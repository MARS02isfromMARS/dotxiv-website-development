import { del, get, put } from '@vercel/blob'
import { eq, and, or } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { friendship, user } from '@/lib/db/schema'

const MAX_PHOTO_SIZE = 4 * 1024 * 1024
const supportedImageTypes = {
  'image/jpeg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
} as const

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

function isOwnedProfilePhoto(pathname: string, userId: string) {
  const prefix = `profiles/${userId}/`
  return pathname.startsWith(prefix) && /^[a-f0-9-]+\.(?:jpg|png|webp)$/i.test(pathname.slice(prefix.length))
}

export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (!origin || origin !== request.nextUrl.origin) {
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
  let uploadedPath: string | null = null

  try {
    if (photo) {
      if (!(photo.type in supportedImageTypes)) {
        return NextResponse.json({ success: false, message: 'Use a JPG, PNG, or WebP image.' }, { status: 400 })
      }

      const bytes = new Uint8Array(await photo.slice(0, 12).arrayBuffer())
      if (!hasValidImageSignature(photo.type, bytes)) {
        return NextResponse.json({ success: false, message: 'That file does not appear to be a valid image.' }, { status: 400 })
      }

      const extension = supportedImageTypes[photo.type as keyof typeof supportedImageTypes]
      const pathname = `profiles/${session.user.id}/${crypto.randomUUID()}.${extension}`
      const uploaded = await put(pathname, photo, {
        access: 'private',
        contentType: photo.type,
        addRandomSuffix: false,
      })
      uploadedPath = uploaded.pathname
      image = uploaded.pathname
    } else if (removePhoto) {
      image = null
    }

    await db.update(user).set({ name, image, updatedAt: new Date() }).where(eq(user.id, session.user.id))
  } catch {
    if (uploadedPath) await del(uploadedPath).catch(() => undefined)
    return NextResponse.json({ success: false, message: 'We could not save your profile. Please try again.' }, { status: 500 })
  }

  if (currentProfile.image && currentProfile.image !== image && isOwnedProfilePhoto(currentProfile.image, session.user.id)) {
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

  const pathname = request.nextUrl.searchParams.get('pathname')
  const match = pathname?.match(/^profiles\/([a-z0-9_-]{1,128})\/([a-f0-9-]{36})\.(jpg|png|webp)$/i)
  if (!pathname || !match) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  const ownerId = match[1]
  const [owner] = await db
    .select({ id: user.id })
    .from(user)
    .where(and(eq(user.id, ownerId), eq(user.image, pathname)))
    .limit(1)

  if (!owner) return NextResponse.json({ error: 'Not found' }, { status: 404 })

  if (ownerId !== session.user.id) {
    const [relationship] = await db
      .select({ id: friendship.id })
      .from(friendship)
      .where(and(
        or(
          and(eq(friendship.userId, session.user.id), eq(friendship.friendId, ownerId)),
          and(eq(friendship.userId, ownerId), eq(friendship.friendId, session.user.id)),
        ),
        or(eq(friendship.status, 'accepted'), eq(friendship.status, 'pending')),
      ))
      .limit(1)

    if (!relationship) return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  try {
    const result = await get(pathname, {
      access: 'private',
      ifNoneMatch: request.headers.get('if-none-match') ?? undefined,
    })

    if (!result) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    if (result.statusCode === 304) {
      return new NextResponse(null, {
        status: 304,
        headers: {
          ETag: result.blob.etag,
          'Cache-Control': 'private, no-cache',
          'Cross-Origin-Resource-Policy': 'same-origin',
        },
      })
    }

    return new NextResponse(result.stream, {
      headers: {
        'Content-Type': result.blob.contentType,
        'Content-Length': String(result.blob.size),
        ETag: result.blob.etag,
        'Cache-Control': 'private, no-cache',
        'Cross-Origin-Resource-Policy': 'same-origin',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Unable to serve profile image' }, { status: 500 })
  }
}
