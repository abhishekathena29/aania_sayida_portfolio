import { education, skills } from '../data'
import { Diamond } from './icons'

export default function EducationSkills() {
  return (
    <section className="resume" id="resume">
      <span className="resume-ghost" aria-hidden="true">
        RESUME
        <br />
        RESUME
      </span>

      <div className="resume-col">
        <h2 className="section-title section-title--light">Education</h2>
        <ul className="timeline">
          <li className="timeline-item">
            <Diamond />
            <div>
              <div className="timeline-period">{education.school.period}</div>
              <div className="timeline-title">{education.school.name}</div>
              <div className="timeline-detail">{education.school.detail}</div>
              <div className="timeline-detail">{education.school.coursework}</div>
            </div>
          </li>
          <li className="timeline-item">
            <Diamond />
            <div>
              <div className="timeline-title">{education.toefl}</div>
            </div>
          </li>
        </ul>

        <h3 className="resume-subheading">Courses</h3>
        <ul className="course-list">
          {education.courses.map((course) => (
            <li key={course}>{course}</li>
          ))}
        </ul>
      </div>

      <div className="resume-col">
        <h2 className="section-title section-title--light">Technical Skills</h2>

        <div className="skills-grid">
          <div>
            <h3 className="resume-subheading">Master of</h3>
            <div className="pill-row">
              {skills.coding.master.map((s) => (
                <span className="pill pill--dark" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h3 className="resume-subheading">Proficient in</h3>
            <div className="pill-row">
              {skills.coding.proficient.map((s) => (
                <span className="pill pill--dark" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pill-row pill-row--wrap">
          {skills.tags.map((tag) => (
            <span className="pill pill--outline" key={tag}>
              {tag}
            </span>
          ))}
        </div>

        <h2 className="section-title section-title--light resume-languages-title">
          Languages
        </h2>
        <div className="languages-row">
          {skills.languagesSpoken.map((lang) => (
            <div className="language-item" key={lang.name}>
              <strong>{lang.name}</strong>
              <span>{lang.level}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
