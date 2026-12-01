import type { ReactNode } from 'react'

type ProfileAvatarProps = {
  name: string
  image: string | null
  className?: string
  decorative?: boolean
  children?: ReactNode
}

export function ProfileAvatar({ name, image, className = '', decorative = false, children }: ProfileAvatarProps) {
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

  return imageSrc ? (
    <img className={sharedClassName} src={imageSrc} alt={decorative ? '' : accessibleLabel ?? ''} loading="lazy" decoding="async" />
  ) : (
    <span className={sharedClassName} role={decorative ? undefined : 'img'} aria-label={accessibleLabel} aria-hidden={decorative || undefined}>
      {initials}
      {children}
    </span>
  )
}
