import { projects, type ProjectItem } from '../data'

interface WorkProps {
  onSelectProject: (proj: ProjectItem) => void
}

export default function Work({ onSelectProject }: WorkProps) {
  return (
    <div className="column-card" data-column-id="projects">
      <div className="column-scroll-area no-scrollbar">
        {/* Sticky Frosted Header */}
        <header className="column-sticky-header">
          <div className="column-header-blur" />
          <div className="column-header-title font-mono">
            <span>Highlighted work</span>
          </div>
        </header>

        <div className="column-content space-y-4">
          {projects.map((proj) => (
            <button
              key={proj.id}
              type="button"
              className="project-card-item group"
              onClick={() => onSelectProject(proj)}
            >
              {/* 16:9 Main Preview Banner */}
              <div
                className="project-hero-preview"
                style={{ background: proj.bannerGradient }}
              >
                <div className="project-hero-badge font-mono">
                  {proj.category}
                </div>
                <div className="project-hero-text">
                  <h4 className="project-hero-name">{proj.title}</h4>
                  <p className="project-hero-desc">{proj.tagline}</p>
                </div>
              </div>

              {/* 4-Column Sub Thumbnails */}
              {proj.thumbnails && (
                <div className="project-thumbs-grid">
                  {proj.thumbnails.map((thumb) => (
                    <div
                      key={thumb.title}
                      className="project-sub-thumb"
                      style={{ background: `${thumb.color}33`, borderColor: `${thumb.color}55` }}
                    >
                      <div className="thumb-indicator" style={{ background: thumb.color }} />
                      <span className="thumb-caption font-mono">{thumb.caption}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom Card Title Row */}
              <div className="project-footer-row">
                <div className="project-title-group">
                  <span className="project-emblem">✦</span>
                  <span className="project-footer-title">{proj.title}</span>
                </div>
                <span className="project-period-badge font-mono">{proj.period}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

