import { timelineItems, type TimelineItem } from '../data'

interface JourneyProps {
  onSelectItem: (item: TimelineItem) => void
}

const YEARS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019]

export default function Journey({ onSelectItem }: JourneyProps) {
  return (
    <div className="column-card" data-column-id="timeline">
      <div className="column-scroll-area no-scrollbar">
        {/* Sticky Frosted Header */}
        <header className="column-sticky-header">
          <div className="column-header-blur" />
          <div className="column-header-title font-mono">
            <span>Career Journey</span>
          </div>
        </header>

        <div className="column-content">
          <div className="timeline-container">
            {/* Year ruler background grid */}
            <div className="timeline-year-grid" aria-hidden="true">
              {YEARS.map((year, idx) => (
                <div
                  key={year}
                  className="timeline-year-row"
                  style={{ top: `${idx * 110}px` }}
                >
                  <div className="timeline-grid-line" />
                  <div className="timeline-year-label font-mono">
                    <span>{year}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Timeline track and items */}
            <div className="timeline-content-layout" style={{ minHeight: `${YEARS.length * 110 + 40}px` }}>
              {/* Left patterned side strip */}
              <div className="timeline-side-strip">
                <div className="timeline-side-label font-mono">
                  Research &amp; Leadership
                </div>
              </div>

              {/* Main lanes for position cards */}
              <div className="timeline-cards-lane">
                {timelineItems.map((item, index) => {
                  const yearIndex = YEARS.indexOf(parseInt(item.year, 10))
                  const baseTop = (yearIndex >= 0 ? yearIndex : 2) * 110 + (index % 2) * 38 + 12

                  return (
                    <div
                      key={item.id}
                      className="timeline-card-pill group"
                      style={{
                        top: `${baseTop}px`,
                        borderColor: `${item.color}33`,
                      }}
                      onClick={() => onSelectItem(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          onSelectItem(item)
                        }
                      }}
                    >
                      <div className="card-pill-inner">
                        {/* Logo Icon */}
                        <div
                          className="card-pill-logo"
                          style={{
                            background: `${item.color}20`,
                            color: item.color,
                            borderColor: `${item.color}40`,
                          }}
                        >
                          {item.logoText}
                        </div>

                        {/* Title & Org */}
                        <div className="card-pill-meta">
                          <div className="card-pill-title-row">
                            <h3 className="card-pill-role">{item.role}</h3>
                            <span className="card-pill-dot" />
                            <span className="card-pill-org">{item.org}</span>
                          </div>
                          <div className="card-pill-period font-mono">
                            {item.period}
                          </div>
                        </div>

                        {/* Arrow hint icon */}
                        <div className="card-pill-arrow">
                          <svg viewBox="0 0 12 12" fill="none" className="arrow-icon">
                            <path
                              d="M4.5 2.5L8 6L4.5 9.5"
                              stroke="currentColor"
                              strokeWidth="1.2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

