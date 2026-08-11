import { leadership } from '../data'
import { Star } from './icons'

const TAGS = [
  'Founder',
  'Research & Publishing',
  'Digital Archiving',
  'Data Privacy',
  'Community Building',
]

export default function Leadership() {
  return (
    <section className="leadership" id="leadership">
      <h2 className="section-title">Leadership</h2>
      <div className="leadership-block">
        <ul className="leadership-list">
          {leadership.map((item) => (
            <li className="leadership-item" key={`${item.role}-${item.period}`}>
              <Star />
              <div>
                <div className="leadership-item-head">
                  <span className="leadership-period">{item.period}</span>
                  <span className="leadership-role">
                    {item.role}
                    {item.org ? `, ${item.org}` : ''}
                  </span>
                </div>
                {item.points.length > 0 && (
                  <ul className="leadership-points">
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="pill-row pill-row--wrap leadership-tags">
          {TAGS.map((tag) => (
            <span className="pill pill--black" key={tag}>
              #{tag.replace(/\s+/g, '')}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
