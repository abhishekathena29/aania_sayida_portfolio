import { profile } from '../data'

export default function Footer() {
  return (
    <footer className="footer-bar" id="contact">
      <span>{profile.name}</span>
      <span className="footer-bar-sep">·</span>
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <span className="footer-bar-sep">·</span>
      <a href={`tel:${profile.phone.replace(/\s+/g, '')}`}>{profile.phone}</a>
      <span className="footer-bar-sep">·</span>
      <span>{profile.location}</span>
      <span className="footer-bar-copy">© {new Date().getFullYear() || '2026'} — Built with intent.</span>
    </footer>
  )
}
