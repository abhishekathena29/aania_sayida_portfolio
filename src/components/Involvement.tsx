import { involvement, programs } from '../data'
import { Diamond } from './icons'

export default function Involvement() {
  return (
    <section className="involvement" id="involvement">
      <div className="involvement-col">
        <h2 className="section-title">Community Engagement</h2>
        <ul className="timeline timeline--ink">
          {involvement.map((item) => (
            <li className="timeline-item" key={item.title}>
              <Diamond color="var(--green)" />
              <div>
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-title">
                  {item.title}
                  {item.org ? `, ${item.org}` : ''}
                </div>
                <div className="timeline-detail">{item.detail}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="involvement-col">
        <h2 className="section-title">Programs &amp; Internships</h2>
        <ul className="timeline timeline--ink">
          {programs.map((item) => (
            <li className="timeline-item" key={item.title}>
              <Diamond color="var(--green)" />
              <div>
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-title">{item.title}</div>
                <div className="timeline-detail">{item.detail}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
