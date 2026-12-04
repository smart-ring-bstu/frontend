import { useId } from 'react'

/*
  ВРЕМЕННЫЙ логотип, нарисованный вручную «по мотивам».
  TODO: экспортировать настоящий логотип из Figma в SVG
  (выделить иконку → справа Export → SVG) и подставить сюда.
*/
function Logo() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <defs>
        <linearGradient id="auring-logo-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--logo-purple)' }} />
          <stop offset="1" style={{ stopColor: 'var(--logo-blue)' }} />
        </linearGradient>
      </defs>
      <circle cx="14" cy="14" r="14" style={{ fill: 'var(--color-arapawa)' }} />
      <circle
        cx="14"
        cy="14"
        r="9"
        fill="none"
        stroke="url(#auring-logo-ring)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="48 9"
      />
      <path
        d="M14 10.5 15 13l2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1Z"
        style={{ fill: 'var(--color-white)' }}
      />
    </svg>
  )
}

export default Logo

export function CatalogLogo() {
  const gradientId = useId()

  return (
    <svg aria-hidden="true" width="50" height="50" viewBox="0 0 50 50" fill="none">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#99C1B9" />
          <stop offset="50%" stopColor="#D88C99" />
          <stop offset="100%" stopColor="#F2D0AA" />
        </linearGradient>
      </defs>
      <circle cx="25" cy="25" r="17" stroke={`url(#${gradientId})`} strokeWidth="4" />
      <path
        d="M21 28L22.5 24.5L26 23L22.5 21.5L21 18L19.5 21.5L16 23L19.5 24.5L21 28Z"
        fill="#F1E3D3"
      />
    </svg>
  )
}
