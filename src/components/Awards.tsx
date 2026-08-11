import { awards } from '../data'
import { Diamond } from './icons'

export default function Awards() {
  return (
    <section className="awards" id="awards">
      <h2 className="section-title section-title--light">Academic Honors &amp; Awards</h2>
      <ul className="timeline">
        {awards.map((item) => (
          <li className="timeline-item" key={`${item.title}-${item.year}`}>
            <Diamond />
            <div>
              <div className="timeline-period">{item.year}</div>
              <div className="timeline-title">{item.title}</div>
              <div className="timeline-detail">{item.detail}</div>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
