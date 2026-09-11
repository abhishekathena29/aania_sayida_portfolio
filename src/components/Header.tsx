import { profile } from '../data'

interface HeaderProps {
  onScroll: (dir: 1 | -1) => void
  canScrollLeft?: boolean
  canScrollRight?: boolean
}

export default function Header({
  onScroll,
  canScrollLeft = true,
  canScrollRight = true,
}: HeaderProps) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div className="header-brand">
          <h1 className="brand-name">{profile.name}</h1>
        </div>

        <div className="header-controls">
          <button
            type="button"
            aria-label="Previous column"
            disabled={!canScrollLeft}
            className={`nav-arrow-btn ${!canScrollLeft ? 'disabled' : ''}`}
            onClick={() => onScroll(-1)}
          >
            <svg viewBox="0 0 14 14" fill="none" className="nav-arrow-svg">
              <path
                d="M8.5 3.5 5 7l3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            aria-label="Next column"
            disabled={!canScrollRight}
            className={`nav-arrow-btn ${!canScrollRight ? 'disabled' : ''}`}
            onClick={() => onScroll(1)}
          >
            <svg viewBox="0 0 14 14" fill="none" className="nav-arrow-svg">
              <path
                d="M5.5 3.5 9 7l-3.5 3.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}

