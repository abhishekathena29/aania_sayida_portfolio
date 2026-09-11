import { education, skills } from '../data'

export default function Skills() {
  return (
    <div className="column-card" data-column-id="skills">
      <div className="column-scroll-area no-scrollbar">
        {/* Sticky Frosted Header */}
        <header className="column-sticky-header">
          <div className="column-header-blur" />
          <div className="column-header-title font-mono">
            <span>Technical Skills &amp; Courses</span>
          </div>
        </header>

        <div className="column-content space-y-6">
          {/* Master of */}
          <div className="skills-group space-y-2">
            <div className="group-label-row">
              <span className="skills-subhead font-mono">Master of</span>
              <span className="skills-dotted-line" />
            </div>
            <div className="skills-pill-wrap">
              {skills.coding.master.map((s) => (
                <span className="skill-pill-emerald font-mono" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Proficient in */}
          <div className="skills-group space-y-2">
            <div className="group-label-row">
              <span className="skills-subhead font-mono">Proficient in</span>
              <span className="skills-dotted-line" />
            </div>
            <div className="skills-pill-wrap">
              {skills.coding.proficient.map((s) => (
                <span className="skill-pill-zinc font-mono" key={s}>
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Specialties & Tools */}
          <div className="skills-group space-y-2">
            <div className="group-label-row">
              <span className="skills-subhead font-mono">Domains &amp; Methods</span>
              <span className="skills-dotted-line" />
            </div>
            <div className="skills-pill-wrap">
              {skills.specialties.map((tag) => (
                <span className="skill-pill-outline" key={tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Spoken Languages */}
          <div className="skills-group space-y-2">
            <div className="group-label-row">
              <span className="skills-subhead font-mono">Spoken Languages</span>
              <span className="skills-dotted-line" />
            </div>
            <div className="languages-list space-y-2">
              {skills.languagesSpoken.map((lang) => (
                <div className="language-card" key={lang.name}>
                  <div className="lang-name font-medium">{lang.name}</div>
                  <div className="lang-level font-mono text-xs text-text-tertiary">
                    {lang.level}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div className="skills-group space-y-2">
            <div className="group-label-row">
              <span className="skills-subhead font-mono">Certified Courses</span>
              <span className="skills-dotted-line" />
            </div>
            <div className="courses-list space-y-2.5">
              {education.courses.map((course) => (
                <div className="course-card" key={course.title}>
                  <h4 className="course-title">{course.title}</h4>
                  <p className="course-detail font-mono">{course.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

