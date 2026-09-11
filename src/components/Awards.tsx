import { awards } from '../data'

export default function Awards() {
  return (
    <div className="column-card" data-column-id="awards">
      <div className="column-scroll-area no-scrollbar">
        {/* Sticky Frosted Header */}
        <header className="column-sticky-header">
          <div className="column-header-blur" />
          <div className="column-header-title font-mono">
            <span>Honors &amp; Awards</span>
          </div>
        </header>

        <div className="column-content space-y-4">
          <div className="awards-timeline">
            {awards.map((item, idx) => (
              <div className="award-item" key={`${item.title}-${idx}`}>
                <div className="award-year-badge font-mono">{item.year}</div>
                <div className="award-body">
                  <h3 className="award-title">{item.title}</h3>
                  <p className="award-detail">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

