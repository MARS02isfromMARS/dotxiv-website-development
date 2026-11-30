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

  return image ? (
    <img className={sharedClassName} src={image} alt={decorative ? '' : accessibleLabel ?? ''} />
  ) : (
    <span className={sharedClassName} role={decorative ? undefined : 'img'} aria-label={accessibleLabel} aria-hidden={decorative || undefined}>
      {initials}
      {children}
    </span>
  )
}
