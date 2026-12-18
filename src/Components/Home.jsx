import { useState } from 'react'
import { LuArrowDown, LuMail, LuMapPin } from 'react-icons/lu'
import computer from '../assets/computer.webp'
import { SocialLinks } from './Shared'
import Snake from './Snake'

export default function Home() {
  const [playing, setPlaying] = useState(false)
  return (
    <section id="Home" className="hero" aria-label="Introduction" tabIndex={-1}>
      {/* Make the illustration’s white background transparent in both themes. */}
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <filter id="remove-paper" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 -9 8.8 0" />
        </filter>
      </svg>
      <div className="container hero-inner">
        <div className="intro">
          <p className="availability">Open to opportunities</p>
          <h1>
            Santhosh
            <br />
            Bojanapally<span>.</span>
          </h1>
          <p className="summary">
            <strong>Software engineer</strong> pursuing an MS in Computer Science at{' '}
            <span>
              Arizona State University
              <svg viewBox="0 0 220 11" preserveAspectRatio="none" aria-hidden="true">
                <path d="M2 8Q94 -2 218 6Q97 4 12 10Z" />
              </svg>
            </span>
            .
          </p>
          <div className="actions">
            <a className="button primary" href="#Projects">
              View projects <LuArrowDown />
            </a>
            <a className="button" href="#Contactme">
              Get in touch <LuMail />
            </a>
          </div>
          <div className="intro-links">
            <SocialLinks />
            <span className="location">
              <LuMapPin /> Tempe, AZ
            </span>
          </div>
        </div>

        <button
          className="computer"
          onClick={() => setPlaying(true)}
          aria-label="Play Snake"
          aria-haspopup="dialog"
        >
          <img
            src={computer}
            width="1448"
            height="1086"
            fetchPriority="high"
            alt="Illustrated retro computer with a smiling screen, keyboard and Arizona cactus"
          />
          <span className="play-note" aria-hidden="true">
            Play Snake!
            <svg viewBox="0 0 78 46" fill="none">
              <path
                d="M2 32C25 53 66 40 72 5M59 14L72 4L76 20"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.1"
              />
            </svg>
          </span>
        </button>
      </div>
      {playing && <Snake onClose={() => setPlaying(false)} />}
    </section>
  )
}
