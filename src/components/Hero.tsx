import { profile } from '../data'
import { Sparkle } from './icons'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Sparkle className="hero-sparkle hero-sparkle--1" size={22} />
      <Sparkle className="hero-sparkle hero-sparkle--2" size={14} color="var(--coral)" />
      <div className="hero-title-wrap">
        <h1 className="hero-title">
          PORTFOLIO
          <span className="hero-title-ghost" aria-hidden="true">
            PORTFOLIO
            <br />
            PORTFOLIO
          </span>
        </h1>
        <div className="hero-contact">
          <span>{profile.email}</span>
          <span>{profile.phone}</span>
          <span>{profile.location}</span>
        </div>
      </div>
      <div className="hero-footer">
        <p className="hero-tagline">{profile.tagline}</p>
        <a className="hero-scroll" href="#about">
          Scroll
          <br />
          down
        </a>
      </div>
    </section>
  )
}
