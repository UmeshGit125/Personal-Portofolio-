import { useState, type ChangeEvent, type FormEvent } from 'react'
import { contact, links } from '../data/site'
import { Icon, SocialLinks, Title } from './ui'

type Status = 'idle' | 'sending' | 'sent' | 'error'

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState<Status>('idle')

  const field = (key: keyof typeof form) => ({
    id: key,
    name: key,
    required: true,
    value: form[key],
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm({ ...form, [key]: e.target.value }),
  })

  async function onSubmit(e: FormEvent) {
    e.preventDefault()

    // No form backend configured: hand the message to the visitor's mail app
    if (!contact.formEndpoint) {
      const body = `${form.message}\n\n${form.name} (${form.email})`
      window.location.href = `mailto:${links.email}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`
      setStatus('sent')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(contact.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(form),
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="form-sent" role="status">
        <h3>{contact.formEndpoint ? 'Message sent' : 'Almost there'}</h3>
        <p>
          {contact.formEndpoint
            ? "Thanks for reaching out! I'll get back to you within 24 hours."
            : `Your email app should have opened with the message ready to send. If it didn't, write to ${links.email}.`}
        </p>
        <button className="button button--outline" onClick={() => setStatus('idle')}>
          Back to the form
        </button>
      </div>
    )
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div>
        <label htmlFor="name">Name</label>
        <input {...field('name')} autoComplete="name" />
      </div>
      <div>
        <label htmlFor="email">Email</label>
        <input {...field('email')} type="email" autoComplete="email" />
      </div>
      <div className="form-wide">
        <label htmlFor="subject">Subject</label>
        <input {...field('subject')} />
      </div>
      <div className="form-wide">
        <label htmlFor="message">Message</label>
        <textarea {...field('message')} rows={5} />
      </div>
      <div className="form-wide">
        {status === 'error' && (
          <p role="alert">Your message wasn't sent. Please try again, or write to {links.email}.</p>
        )}
        <button type="submit" className="button button--outline" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'} <Icon name="right" />
        </button>
      </div>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="container section split" aria-labelledby="contact-title">
      <div className="reveal">
        <Title id="contact-title" {...contact.heading} />
        {/* The no-break space keeps the dot from starting a line */}
        <p className="lead">{contact.text.replace(' · ', '\u00a0· ')}</p>
        <div className="actions">
          <a href={`mailto:${links.email}`} className="button button--primary">
            Email me <Icon name="right" />
          </a>
          <a href={links.resume} download className="button button--outline">
            Download resume
          </a>
        </div>
        <div className="actions">
          <SocialLinks />
        </div>
      </div>
      <div className="form-card reveal">
        <ContactForm />
      </div>
    </section>
  )
}
