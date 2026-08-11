const LINKS = [
  { href: '#about', label: 'About' },
  { href: '#resume', label: 'Resume' },
  { href: '#leadership', label: 'Leadership' },
  { href: '#extracurriculars', label: 'Beyond School' },
]

export default function Nav() {
  return (
    <header className="nav">
      <a className="nav-brand" href="#top">
        <span className="nav-brand-mark">✦</span> Aania Mir
      </a>
      <nav className="nav-links">
        {LINKS.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href="#contact">
        Get in touch
      </a>
    </header>
  )
}
