export function ArrowLeft({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15 5L8 12L15 19"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function ArrowRight({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 5L16 12L9 19"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function MailIcon({ size = 16, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.5" stroke={color} strokeWidth="1.6" />
      <path d="M4 6.5L12 13L20 6.5" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function CopyIcon({ size = 15, color = 'currentColor' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="8.5" y="8.5" width="12" height="12" rx="2.5" stroke={color} strokeWidth="1.6" />
      <path
        d="M15.5 8.5V6.5C15.5 5.4 14.6 4.5 13.5 4.5H5.5C4.4 4.5 3.5 5.4 3.5 6.5V14.5C3.5 15.6 4.4 16.5 5.5 16.5H7.5"
        stroke={color}
        strokeWidth="1.6"
      />
    </svg>
  )
}

export function Diamond({ color = 'var(--coral)' }: { color?: string }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true">
      <path d="M5 0 L10 5 L5 10 L0 5 Z" fill={color} />
    </svg>
  )
}

export function Sparkle({
  size = 18,
  color = 'var(--mustard)',
  className,
}: {
  size?: number
  color?: string
  className?: string
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 0 L14.2 9.8 L24 12 L14.2 14.2 L12 24 L9.8 14.2 L0 12 L9.8 9.8 Z"
        fill={color}
      />
    </svg>
  )
}

export function Star({ size = 14, color = 'var(--coral)' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 0 L14.6 9.4 L24 12 L14.6 14.6 L12 24 L9.4 14.6 L0 12 L9.4 9.4 Z"
        fill={color}
      />
    </svg>
  )
}

export function MunIcon({ size = 26, color = 'var(--green)' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.6" />
      <ellipse cx="12" cy="12" rx="9.5" ry="4" stroke={color} strokeWidth="1.4" />
      <line x1="2.5" y1="12" x2="21.5" y2="12" stroke={color} strokeWidth="1.4" />
      <line x1="12" y1="2.5" x2="12" y2="21.5" stroke={color} strokeWidth="1.4" />
    </svg>
  )
}

export function MusicIcon({ size = 26, color = 'var(--green)' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M9 17V4.6L20 3v11.4"
        stroke={color}
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="6" cy="17.5" r="3" stroke={color} strokeWidth="1.6" />
      <circle cx="17" cy="14.5" r="3" stroke={color} strokeWidth="1.6" />
    </svg>
  )
}

export function TennisIcon({ size = 26, color = 'var(--green)' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.6" />
      <path
        d="M4 6c2.5 2.5 2.5 9.5 0 12M20 6c-2.5 2.5-2.5 9.5 0 12"
        stroke={color}
        strokeWidth="1.4"
      />
    </svg>
  )
}

export function BaseballIcon({ size = 26, color = 'var(--green)' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="1.6" />
      <path
        d="M6 4c2.4 3 2.4 13 0 16M18 4c-2.4 3-2.4 13 0 16"
        stroke={color}
        strokeWidth="1.2"
        fill="none"
      />
    </svg>
  )
}
