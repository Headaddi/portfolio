'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import {
  Mail,
  MapPin,
  Phone,
  Send,
  Copy,
  Check,
  Loader2,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react'
import { contact } from '@/lib/data'

type FormFields = {
  name: string
  email: string
  message: string
}

type FieldErrors = Partial<Record<keyof FormFields, string>>

export default function Contact() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.25 })

  const [formData, setFormData] = useState<FormFields>({
    name: '',
    email: '',
    message: '',
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const validateClient = (data: FormFields): FieldErrors => {
    const nextErrors: FieldErrors = {}
    if (data.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (data.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const clientErrors = validateClient(formData)
    if (Object.keys(clientErrors).length > 0) {
      setErrors(clientErrors)
      setStatus('error')
      setStatusMessage('Please fix the highlighted fields.')
      return
    }

    setErrors({})
    setStatus('submitting')
    setStatusMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      const data = (await response.json()) as {
        ok?: boolean
        error?: string
        errors?: FieldErrors
      }

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors)
        setStatus('error')
        setStatusMessage(data.error ?? 'Something went wrong. Please try again.')
        return
      }

      setStatus('success')
      setStatusMessage('Thanks for reaching out! Your message has been received.')
      setFormData({ name: '', email: '', message: '' })
    } catch {
      setStatus('error')
      setStatusMessage('Network error. Please try again or email me directly.')
    }
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const field = e.target.name as keyof FormFields
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Clipboard API unavailable
    }
  }

  const contactItems = [
    {
      icon: Mail,
      text: contact.email,
      href: `mailto:${contact.email}`,
    },
    {
      icon: Phone,
      text: contact.phone,
      href: contact.phoneHref,
    },
    {
      icon: MapPin,
      text: contact.location,
      href: undefined,
    },
  ]

  return (
    <section
      id="contact"
      className="py-24 px-4 bg-slate-50 dark:bg-zinc-900/50 border-t border-slate-100 dark:border-zinc-900"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            {contact.eyebrow}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-2 mb-4">
            {contact.title}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-lg">
            {contact.subtitle}
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-8"
          >
            <div>
              <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-3">
                {contact.heading}
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                {contact.note}
              </p>
            </div>

            <div className="space-y-5">
              {contactItems.map((item) => {
                const content = (
                  <>
                    <div className="p-3 rounded-full border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-600 dark:text-slate-300">
                      <item.icon size={20} />
                    </div>
                    <span className="text-base">{item.text}</span>
                  </>
                )

                return item.href ? (
                  <motion.a
                    key={item.text}
                    href={item.href}
                    whileHover={{ x: 6 }}
                    className="flex items-center gap-4 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors"
                  >
                    {content}
                  </motion.a>
                ) : (
                  <div
                    key={item.text}
                    className="flex items-center gap-4 text-slate-700 dark:text-slate-300"
                  >
                    {content}
                  </div>
                )
              })}
            </div>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-slate-300 dark:hover:border-zinc-700 transition"
            >
              {copied ? (
                <>
                  <Check size={16} className="text-emerald-500" />
                  Email copied to clipboard
                </>
              ) : (
                <>
                  <Copy size={16} />
                  Copy email address
                </>
              )}
            </button>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, x: 24 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            onSubmit={handleSubmit}
            noValidate
            className="space-y-5 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-sm"
          >
            {(
              [
                { label: 'Your Name', name: 'name', type: 'text', placeholder: 'John Doe' },
                {
                  label: 'Your Email',
                  name: 'email',
                  type: 'email',
                  placeholder: 'john@example.com',
                },
              ] as const
            ).map((field) => (
              <div key={field.name}>
                <label
                  htmlFor={`contact-${field.name}`}
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
                >
                  {field.label}
                </label>
                <input
                  id={`contact-${field.name}`}
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  required
                  placeholder={field.placeholder}
                  className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-zinc-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition ${
                    errors[field.name]
                      ? 'border-rose-500 focus:border-rose-500'
                      : 'border-slate-300 dark:border-zinc-700 focus:border-indigo-500'
                  }`}
                />
                {errors[field.name] && (
                  <p className="mt-1.5 text-xs text-rose-500">{errors[field.name]}</p>
                )}
              </div>
            ))}

            <div>
              <label
                htmlFor="contact-message"
                className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2"
              >
                Your Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell me about your project…"
                className={`w-full px-4 py-3 border rounded-lg bg-white dark:bg-zinc-950 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-zinc-500 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition ${
                  errors.message
                    ? 'border-rose-500 focus:border-rose-500'
                    : 'border-slate-300 dark:border-zinc-700 focus:border-indigo-500'
                }`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-rose-500">{errors.message}</p>
              )}
            </div>

            {status === 'success' && (
              <div className="flex items-center gap-2 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-4 py-3 text-sm text-emerald-700 dark:text-emerald-300">
                <CheckCircle2 size={18} className="shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            {status === 'error' && statusMessage && (
              <div className="flex items-center gap-2 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
                <AlertCircle size={18} className="shrink-0" />
                <span>{statusMessage}</span>
              </div>
            )}

            <motion.button
              type="submit"
              disabled={status === 'submitting'}
              className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-60 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition"
              whileHover={{ scale: status === 'submitting' ? 1 : 1.01 }}
              whileTap={{ scale: status === 'submitting' ? 1 : 0.98 }}
            >
              {status === 'submitting' ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send size={18} />
                  Send message
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
