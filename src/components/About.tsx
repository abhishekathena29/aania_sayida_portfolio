import { useEffect, useState } from 'react'
import { profile } from '../data'
import DitherCanvas from './DitherCanvas'

export default function About() {
  const [copied, setCopied] = useState(false)
  const [decimalAge, setDecimalAge] = useState('16.0000000000')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
    } catch {
      // fallback
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Live ticking decimal age counter
  useEffect(() => {
    const birthTime = new Date('2008-04-12T00:00:00').getTime()
    const msInYear = 365.2425 * 24 * 60 * 60 * 1000

    let animId: number

    const tick = () => {
      const now = Date.now()
      const age = (now - birthTime) / msInYear
      setDecimalAge(age.toFixed(10))
      animId = requestAnimationFrame(tick)
    }

    animId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(animId)
  }, [])

  return (
    <div className="column-card" data-column-id="about">
      <div className="column-scroll-area no-scrollbar">
        {/* Sticky Frosted Header */}
        <header className="column-sticky-header">
          <div className="column-header-blur" />
          <div className="column-header-title font-mono">
            <span>About me</span>
          </div>
        </header>

        <div className="column-content space-y-6">
          {/* Dither Halftone Portrait Canvas */}
          <div className="portrait-wrapper">
            <DitherCanvas />
          </div>

          {/* Heading and Bio */}
          <div className="space-y-3">
            <h2 className="about-hero-title">
              Hey, I'm Aania. {profile.tagline}
            </h2>

            <p className="about-hero-desc">
              {profile.bio}
            </p>

            {/* Action Buttons */}
            <div className="about-action-row">
              <a
                href={profile.socials.x}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="X profile"
                className="action-btn-icon"
              >
                <svg viewBox="0 0 1200 1227" fill="none" className="social-svg">
                  <path
                    d="M714.163 519.284L1160.89 0H1055.03L667.137 450.887L357.328 0H0L468.492 681.821L0 1226.37H105.866L515.491 750.218L842.672 1226.37H1200L714.137 519.284H714.163ZM569.165 687.828L521.697 619.934L144.011 79.6944H306.615L611.412 515.685L658.88 583.579L1055.08 1150.3H892.476L569.165 687.854V687.828Z"
                    fill="currentColor"
                  />
                </svg>
              </a>

              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer noopener"
                aria-label="LinkedIn profile"
                className="action-btn-icon"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="social-svg">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.46 1.46 0 1 0 0-2.92 1.46 1.46 0 0 0 0 2.92m1.39 9.74v-8.37H5.07v8.37h2.78z" />
                </svg>
              </a>

              <button
                type="button"
                className="action-btn-pill"
                onClick={handleCopy}
                aria-label="Copy email address"
              >
                <svg viewBox="0 0 16 16" fill="none" className="mail-svg">
                  <rect
                    x="1.5"
                    y="3"
                    width="13"
                    height="10"
                    rx="2"
                    stroke="currentColor"
                    strokeWidth="1.2"
                  />
                  <path
                    d="M2.5 4.5L8 9L13.5 4.5"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span>{copied ? 'Email copied!' : 'Copy email'}</span>
              </button>
            </div>
          </div>

          {/* Dotted Leader Metadata Table */}
          <div className="metadata-table space-y-3.5">
            {profile.meta.map((item) => (
              <div className="meta-row space-y-1" key={item.label}>
                <div className="meta-header">
                  <span className="meta-label font-mono">{item.label}</span>
                  <span className="meta-dotted-line" />
                </div>
                <div className="meta-value">{item.value}</div>
              </div>
            ))}

            {/* Live Ticking Age */}
            <div className="meta-row space-y-1">
              <div className="meta-header">
                <span className="meta-label font-mono">Age</span>
                <span className="meta-dotted-line" />
              </div>
              <div className="meta-value font-mono text-emerald-400">
                <span>{decimalAge} years old</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

