// Icônes dessinées à la main pour la page, un seul trait (2.4) partout.

export function DrawnArrow({ flip = false, className = '' }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M38 5c-12 7-19 19-15 33 2 7 6 12 11 17" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      <path d="M34 55l-11-3M34 55l1-11" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Check({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5.5 12.5l4.2 4.2 8.8-9.4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Alert({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M12 7.5v5.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="12" cy="16.6" r="1.4" fill="currentColor" />
    </svg>
  )
}

export function Truck({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3.2v2.8h-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="6.5" cy="17" r="1.9" fill="var(--paper)" stroke="currentColor" strokeWidth="2" />
      <circle cx="17" cy="17" r="1.9" fill="var(--paper)" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function Spinner({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth="3" />
      <path d="M21 12a9 9 0 0 0-9-9" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
