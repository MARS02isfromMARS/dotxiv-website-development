'use client'

import { useState, type ReactNode } from 'react'

type ProfileAvatarProps = {
  name: string
  image: string | null
  className?: string
  decorative?: boolean
  children?: ReactNode
}

export function ProfileAvatar({ name, image, className = '', decorative = false, children }: ProfileAvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null)
  const initials = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0] ?? '')
    .join('')
    .toLocaleUpperCase('en') || 'DX'
  const accessibleLabel = decorative ? undefined : `Profile picture of ${name}`
  const sharedClassName = `profile-avatar ${className}`.trim()
  const imageSrc = image?.startsWith('profiles/')
    ? `/api/account/profile?pathname=${encodeURIComponent(image)}`
    : image
  const showImage = Boolean(imageSrc) && failedSrc !== imageSrc

  return showImage ? (
    <img
      className={sharedClassName}
      src={imageSrc as string}
      alt={decorative ? '' : accessibleLabel ?? ''}
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(imageSrc ?? null)}
    />
  ) : (
    <span className={sharedClassName} role={decorative ? undefined : 'img'} aria-label={accessibleLabel} aria-hidden={decorative || undefined}>
      {initials}
      {children}
    </span>
  )
}
