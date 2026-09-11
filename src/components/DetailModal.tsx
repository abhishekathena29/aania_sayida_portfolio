import { useEffect } from 'react'
import type { ProjectItem, TimelineItem } from '../data'

type ModalItem =
  | { type: 'timeline'; data: TimelineItem }
  | { type: 'project'; data: ProjectItem }

interface DetailModalProps {
  item: ModalItem | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  hasPrev: boolean
  hasNext: boolean
}

export default function DetailModal({
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}: DetailModalProps) {
  useEffect(() => {
    if (!item) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft' && hasPrev) onPrev()
      if (e.key === 'ArrowRight' && hasNext) onNext()
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [item, hasPrev, hasNext, onClose, onPrev, onNext])

  if (!item) return null

  const isProject = item.type === 'project'
  const proj = isProject ? (item.data as ProjectItem) : null
  const time = !isProject ? (item.data as TimelineItem) : null

  const title = proj ? proj.title : time ? `${time.role} — ${time.org}` : ''
  const periodLabel = proj ? `${proj.category.toUpperCase()} • ${proj.period.toUpperCase()}` : time?.employmentType || ''
  const story = proj ? proj.story : time?.story || ''
  const highlights = proj ? proj.highlights : time?.highlights || []
  const tags = proj ? proj.tags : time?.tags || []
  const accentColor = proj ? '#3b82f6' : time?.color || '#10b981'

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-card"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="modal-drag-indicator" />

        {/* Header with Logo Badge & Title */}
        <div className="modal-header">
          <div
            className="modal-logo"
            style={{
              background: `linear-gradient(135deg, ${accentColor}22, ${accentColor}55)`,
              borderColor: `${accentColor}44`,
              color: accentColor,
            }}
          >
            {isProject ? '✦' : time?.logoText || 'AM'}
          </div>

          <div className="modal-title-wrap">
            <h2 className="modal-title">{title}</h2>
            <div className="modal-period font-mono">{periodLabel}</div>
          </div>
        </div>

        {/* Project Visual Banner if Project */}
        {proj && (
          <div className="modal-project-visual">
            <div
              className="modal-project-banner"
              style={{ background: proj.bannerGradient }}
            >
              <div className="modal-project-badge">{proj.category}</div>
              <h3 className="modal-project-hero-title">{proj.title}</h3>
              <p className="modal-project-hero-sub">{proj.tagline}</p>
            </div>

            {proj.thumbnails && proj.thumbnails.length > 0 && (
              <div className="modal-thumbs-grid">
                {proj.thumbnails.map((t) => (
                  <div
                    key={t.title}
                    className="modal-thumb-box"
                    style={{ background: `${t.color}25`, borderColor: `${t.color}40` }}
                  >
                    <span className="modal-thumb-dot" style={{ background: t.color }} />
                    <span className="modal-thumb-title">{t.title}</span>
                    <span className="modal-thumb-caption font-mono">{t.caption}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Stats Row if available */}
        {proj?.stats && (
          <div className="modal-stats-row">
            {proj.stats.map((s) => (
              <div className="modal-stat-item" key={s.label}>
                <span className="modal-stat-value">{s.value}</span>
                <span className="modal-stat-label font-mono">{s.label}</span>
              </div>
            ))}
          </div>
        )}

        {/* Narrative Story */}
        <div className="modal-story">
          <p>{story}</p>
        </div>

        {/* Highlights / STUFF I WORKED ON */}
        {highlights && highlights.length > 0 && (
          <div className="modal-section">
            <div className="modal-section-title font-mono">
              STUFF I WORKED ON
              <span className="modal-dotted-line" />
            </div>

            <ul className="modal-bullet-list">
              {highlights.map((h, i) => (
                <li key={i}>
                  <span className="modal-bullet-dot" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Tech Stack / Tags */}
        {tags && tags.length > 0 && (
          <div className="modal-tags">
            {tags.map((t) => (
              <span className="modal-tag-pill font-mono" key={t}>
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Bottom Floating Control Bar */}
        <div className="modal-controls-bar">
          <button
            type="button"
            className="modal-ctrl-btn"
            disabled={!hasPrev}
            onClick={onPrev}
            aria-label="Previous item"
          >
            <svg viewBox="0 0 14 14" fill="none" className="modal-ctrl-icon">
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
            className="modal-close-pill font-mono"
            onClick={onClose}
          >
            CLOSE
          </button>

          <button
            type="button"
            className="modal-ctrl-btn"
            disabled={!hasNext}
            onClick={onNext}
            aria-label="Next item"
          >
            <svg viewBox="0 0 14 14" fill="none" className="modal-ctrl-icon">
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
    </div>
  )
}
