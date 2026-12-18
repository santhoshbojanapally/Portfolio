import { useEffect, useRef, useState } from 'react'
import { LuArrowUpRight, LuMenu, LuMoon, LuSun, LuX } from 'react-icons/lu'
import { profile } from '../Data/profile'
import { Wordmark } from './Shared'

const sections = ['Home', 'Projects', 'Experience', 'About', 'Contactme']

function ColorMode() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark')

  function switchTheme() {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setDark(!dark)
    try {
      localStorage.setItem('portfolio-theme', next)
    } catch {
      /* The selected theme still works without storage. */
    }
  }

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]').content = dark ? '#191917' : '#faf9f5'
  }, [dark])

  return (
    <button
      className="icon-button"
      aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={switchTheme}
    >
      {dark ? <LuSun /> : <LuMoon />}
    </button>
  )
}

export default function NavBar() {
  const [active, setActive] = useState('Home')
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    const targets = sections.map((id) => document.getElementById(id))
    function updateActive() {
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const current = targets.findLast((section) => section.getBoundingClientRect().top <= 130)
      setActive(atEnd ? sections.at(-1) : current?.id || 'Home')
    }
    updateActive()
    window.addEventListener('scroll', updateActive, { passive: true })
    window.addEventListener('resize', updateActive)
    return () => {
      window.removeEventListener('scroll', updateActive)
      window.removeEventListener('resize', updateActive)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) setOpen(false)
    }
    function onKey(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      ref={header}
      className="header"
      onClick={(event) => {
        if (event.target.closest('a')) setOpen(false)
      }}
    >
      <div className="container header-inner">
        <Wordmark />
        <div className="header-actions">
          <ColorMode />
          <a href={profile.resume} className="button dark resume" target="_blank" rel="noreferrer">
            Resume <LuArrowUpRight />
          </a>
          <button
            ref={toggle}
            className="icon-button toggle"
            aria-controls="main-nav"
            aria-expanded={open}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            onClick={() => setOpen(!open)}
          >
            {open ? <LuX /> : <LuMenu />}
          </button>
        </div>
        <nav aria-label="Main" className={open ? 'open' : ''} id="main-nav">
          {sections.map((id) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>
              {id === 'Contactme' ? 'Contact' : id}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
