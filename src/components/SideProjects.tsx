import { sideProjects } from '../data'

export default function SideProjects() {
  return (
    <div className="column-card" data-column-id="side_projects">
      <div className="column-scroll-area no-scrollbar">
        {/* Sticky Frosted Header */}
        <header className="column-sticky-header">
          <div className="column-header-blur" />
          <div className="column-header-title font-mono">
            <span>Side projects &amp; initiatives</span>
          </div>
        </header>

        <div className="column-content space-y-4">
          <div className="side-projects-list">
            {sideProjects.map((item) => (
              <div className="side-project-card" key={item.title}>
                <div className="side-project-header">
                  <div
                    className="side-project-icon font-mono"
                    style={{
                      background: `${item.color}20`,
                      color: item.color,
                      borderColor: `${item.color}40`,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div className="side-project-meta">
                    <span className="side-project-category font-mono">{item.category}</span>
                    <span className="side-project-caption font-mono">{item.caption}</span>
                  </div>
                </div>

                <h3 className="side-project-title">{item.title}</h3>
                <p className="side-project-detail">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

