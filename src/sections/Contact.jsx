import { useRef, useState } from 'react'
import { ArrowUpRight, Mail, Phone } from 'lucide-react'
import { Github, Linkedin } from '../components/BrandIcons'
import Reveal from '../components/Reveal'
import SectionHeading from '../components/SectionHeading'
import { profile, sectionCopy } from '../data/profile'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validateField(name, value) {
  const trimmed = value.trim()
  if (name === 'name') {
    return trimmed.length >= 2 ? '' : 'Please enter your name (at least 2 characters).'
  }
  if (name === 'email') {
    return EMAIL_PATTERN.test(trimmed) ? '' : 'Enter a valid email address.'
  }
  if (name === 'message') {
    return trimmed.length >= 10 ? '' : 'Please write at least 10 characters.'
  }
  return ''
}

const initialValues = { name: '', email: '', message: '' }
const emptyErrors = { name: '', email: '', message: '' }

const channels = [
  { label: 'Email', value: profile.email, href: profile.emailHref, Icon: Mail, external: false },
  { label: 'LinkedIn', value: profile.linkedinLabel, href: profile.linkedin, Icon: Linkedin, external: true },
  { label: 'GitHub', value: profile.githubLabel, href: profile.github, Icon: Github, external: true },
  { label: 'Phone', value: profile.phone, href: profile.phoneHref, Icon: Phone, external: false },
]

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState(emptyErrors)
  const [status, setStatus] = useState('')
  const fieldRefs = useRef({})

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((current) => ({ ...current, [name]: value }))
    if (errors[name]) {
      setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
    }
  }

  const handleBlur = (event) => {
    const { name, value } = event.target
    setErrors((current) => ({ ...current, [name]: validateField(name, value) }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = {
      name: validateField('name', values.name),
      email: validateField('email', values.email),
      message: validateField('message', values.message),
    }
    setErrors(nextErrors)

    const firstInvalid = Object.keys(nextErrors).find((key) => nextErrors[key])
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus()
      setStatus('')
      return
    }

    const subject = encodeURIComponent('Portfolio enquiry — S. Abdul Ariff')
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    )
    setStatus(
      `Your email app should open with the message ready to send. You can also email ${profile.email} directly.`,
    )
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  const renderField = (name, label, type = 'text') => {
    const errorId = `contact-${name}-error`
    const describedBy = errors[name] ? `contact-helper ${errorId}` : 'contact-helper'
    const Tag = type === 'textarea' ? 'textarea' : 'input'

    return (
      <div className="form-field" key={name}>
        <label className="mono-label" htmlFor={`contact-${name}`}>{label}</label>
        <Tag
          id={`contact-${name}`}
          name={name}
          type={type === 'textarea' ? undefined : type}
          rows={type === 'textarea' ? 5 : undefined}
          className="form-field__input"
          value={values[name]}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-invalid={errors[name] ? 'true' : 'false'}
          aria-describedby={describedBy}
          autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : 'off'}
          ref={(node) => { fieldRefs.current[name] = node }}
        />
        {errors[name] && (
          <p className="form-field__error" id={errorId} role="alert">
            <span className="form-field__marker" aria-hidden="true">!</span>
            {errors[name]}
          </p>
        )}
      </div>
    )
  }

  return (
    <section id="contact" className="section section--plain" aria-labelledby="contact-title">
      <div className="container-shell">
        <Reveal>
          <SectionHeading
            id="contact-title"
            title="Let's Connect"
            support={sectionCopy.contact}
          />
        </Reveal>

        <div className="contact-grid">
          <Reveal>
            <ul className="space-y-1">
              {channels.map(({ label, value, href, Icon, external }) => (
                <li key={label}>
                  <a
                    className="contact-channel flex items-center justify-between gap-4 transition-colors hover:text-[var(--accent)]"
                    href={href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener noreferrer' : undefined}
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={17} className="text-[var(--accent)]" aria-hidden="true" />
                      <span className="mono-label">{label}</span>
                    </span>
                    <span className="meta-row__value text-right">{value}</span>
                    {external && (
                      <>
                        <ArrowUpRight size={14} className="text-[var(--accent)]" aria-hidden="true" />
                        <span className="visually-hidden">(opens in a new tab)</span>
                      </>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.08}>
            <form className="space-y-5" onSubmit={handleSubmit} noValidate>
              {renderField('name', 'Name')}
              {renderField('email', 'Email', 'email')}
              {renderField('message', 'Message', 'textarea')}

              <p className="small-copy" id="contact-helper">
                Submitting opens your email app with the message ready to send. No data is stored here.
              </p>

              <button className="btn-primary w-full sm:w-auto" type="submit">
                Open email app <ArrowUpRight size={16} aria-hidden="true" />
              </button>

              <p className="form-status" role="status" aria-live="polite">{status}</p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
