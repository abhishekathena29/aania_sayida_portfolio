import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer-top">
        <h2 className="footer-heading">Let's talk.</h2>
        <a className="nav-cta" href={`mailto:${profile.email}`}>
          Get in touch
        </a>
      </div>
      <div className="footer-grid">
        <div>
          <h3>Email</h3>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        <div>
          <h3>Phone</h3>
          <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
        </div>
        <div>
          <h3>Location</h3>
          <span>{profile.location}</span>
        </div>
      </div>
      <div className="footer-bottom">
        <span>{profile.name}</span>
        <span>© {new Date().getFullYear() || '2026'} — Built with intent.</span>
      </div>
    </footer>
  )
}
