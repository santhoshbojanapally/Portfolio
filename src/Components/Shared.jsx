import { useLayoutEffect, useRef } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import { SiLeetcode } from 'react-icons/si'
import { LuX } from 'react-icons/lu'
import { profile } from '../Data/profile'

export function Wordmark() {
  return (
    <a className="wordmark" href="#Home" aria-label="Santhosh Bojanapally, home">
      <svg viewBox="0 0 66 32" fill="currentColor" aria-hidden="true">
        <path d="M4 0h22v7H7v5h15v3h4v13h-4v4H0v-7h19v-6H4v-3H0V4h4z" />
        <path fillRule="evenodd" d="M30 0h22v4h4v10h-4v4h4v10h-4v4H30zm7 7v6h12V7zm0 12v6h12v-6z" />
        <path fill="var(--accent)" d="M59 25h7v7h-7z" />
      </svg>
    </a>
  )
}

export function SocialLinks() {
  return (
    <div className="socials">
      <a aria-label="GitHub" title="GitHub" target="_blank" rel="noreferrer" href={profile.github}>
        <FaGithub />
      </a>
      <a
        aria-label="LinkedIn"
        title="LinkedIn"
        target="_blank"
        rel="noreferrer"
        href={profile.linkedin}
      >
        <FaLinkedin />
      </a>
      <a
        aria-label="LeetCode"
        title="LeetCode"
        target="_blank"
        rel="noreferrer"
        href={profile.leetcode}
      >
        <SiLeetcode />
      </a>
    </div>
  )
}

export function Heading({ children }) {
  return (
    <h2 className="heading">
      <svg viewBox="0 0 28 28" aria-hidden="true">
        <path
          d="M12 0h4v8h4V4h4v4h-4v4h8v4h-8v4h4v4h-4v-4h-4v8h-4v-8H8v4H4v-4h4v-4H0v-4h8V8H4V4h4v4h4z"
          fill="var(--accent)"
        />
      </svg>
      {children}
    </h2>
  )
}

export function Modal({ title, children, onClose, className = '' }) {
  const dialog = useRef(null)
  useLayoutEffect(() => {
    const element = dialog.current
    // Restore the opener before React removes the dialog from the DOM.
    const opener = document.activeElement
    element.showModal()
    return () => {
      element.close()
      opener?.focus({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={dialog}
      className={className}
      aria-labelledby="dialog-title"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div className="dialog-inner">
        <div className="dialog-header">
          <h2 id="dialog-title">{title}</h2>
          <button className="icon-button" onClick={onClose} aria-label="Close dialog">
            <LuX />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
