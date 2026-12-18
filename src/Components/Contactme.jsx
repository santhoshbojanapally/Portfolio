import { useEffect, useState } from 'react'
import { LuArrowUpRight, LuCheck, LuCopy, LuSend } from 'react-icons/lu'
import { profile } from '../Data/profile'
import { Heading, SocialLinks } from './Shared'

function Email() {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (!status) return
    const timer = setTimeout(() => setStatus(''), 3000)
    return () => clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('Email copied')
    } catch {
      setStatus('Select the email address to copy it.')
    }
  }

  return (
    <div className="email">
      <a href={'mailto:' + profile.email} className="text-link">
        {profile.email} <LuArrowUpRight />
      </a>
      <button
        className="icon-button"
        onClick={copy}
        aria-label="Copy email address"
        title="Copy email address"
      >
        {status === 'Email copied' ? <LuCheck /> : <LuCopy />}
      </button>
      <span role="status">{status}</span>
    </div>
  )
}

function ContactForm() {
  const [status, setStatus] = useState('idle')
  const sending = status === 'sending'

  async function submit(event) {
    event.preventDefault()
    if (sending) return
    const form = event.currentTarget
    const body = new FormData(form)
    setStatus('sending')
    try {
      const response = await fetch(profile.form, {
        method: 'POST',
        body,
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout?.(20000),
      })
      if (!response.ok) throw new Error()
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={submit} action={profile.form} method="post" onInput={() => setStatus('idle')}>
      <div className="input-group">
        <label>
          Name
          <input required name="name" autoComplete="name" pattern=".*\S.*" readOnly={sending} />
        </label>
        <label>
          Email
          <input required name="email" autoComplete="email" type="email" readOnly={sending} />
        </label>
      </div>
      <label>
        Message
        <textarea
          required
          name="message"
          rows="4"
          readOnly={sending}
          onChange={(event) =>
            event.target.setCustomValidity(event.target.value.trim() ? '' : 'Enter a message.')
          }
        />
      </label>
      <div className="send-row">
        <button className="button primary" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send message'} <LuSend />
        </button>
        <div role="status">
          {status === 'sent' && 'Thanks! Your message was sent.'}
          {status === 'error' && (
            <>
              Couldn’t send your message. Please try again or{' '}
              <a href={'mailto:' + profile.email}>email me directly</a>.
            </>
          )}
        </div>
      </div>
    </form>
  )
}

export default function Contactme() {
  return (
    <section id="Contactme" className="section container contact" aria-label="Contact">
      <div>
        <Heading>Get in touch</Heading>
        <p>
          Have a software engineering opportunity or a project in mind? I’d love to hear from you.
        </p>
        <Email />
        <SocialLinks />
      </div>
      <ContactForm />
    </section>
  )
}
