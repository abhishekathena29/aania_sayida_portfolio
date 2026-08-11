import { profile } from '../data'

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about-copy">
        <h2 className="about-heading">
          Hello,
          <br />
          I'm Aania!
        </h2>
        <p className="about-text">
          I'm a {profile.grade} student at {profile.school} in New Delhi, working
          at the intersection of research, technology, and public interest. I
          founded a digital archive on Kashmir, co-founded a project on data
          privacy, and spend the rest of my time between debate rounds, a
          tennis court, and a piano.
        </p>
        <a className="about-link" href="#leadership">
          See what I've built ↗
        </a>
      </div>
      <div className="about-portrait">
        <div className="about-portrait-visual">
          <div className="about-portrait-block" />
          <div className="about-portrait-frame">
            <span className="about-monogram">AM</span>
          </div>
          <div className="about-badge">Grade 11 · CBSE</div>
        </div>
        <div className="about-contact">
          <h3>Contact</h3>
          <p>{profile.location}</p>
          <p>{profile.email}</p>
          <p>{profile.phone}</p>
        </div>
      </div>
    </section>
  )
}
