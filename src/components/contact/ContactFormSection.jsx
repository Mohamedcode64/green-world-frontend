import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { api } from '../../lib/api.js'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const requiredFieldNames = new Set(['name', 'email', 'phone', 'message'])

export default function ContactFormSection({ data, onSuccess }) {
  const formConfig = data?.form || {}
  const fields = Array.isArray(formConfig.fields) ? formConfig.fields : []
  const [form, setForm] = useState({})
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm((current) => ({ ...current, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess(false)

    try {
      await api.createContactMessage({
        name: form.name || '',
        email: form.email || '',
        phone: form.phone || '',
        subject: form.subject || '',
        message: form.message || '',
      })

      setSuccess(true)
      setForm({})
      onSuccess?.()
    } catch (err) {
      setError(err.message || formConfig.errorText || 'Failed to send.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="mx-auto max-w-2xl text-center"
        >
          <div className="text-xs font-semibold uppercase tracking-widest text-brand-light">
            {data?.subtitle}
          </div>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-dark sm:text-4xl">
            {data?.title}
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="overflow-hidden rounded-xl shadow-md ring-1 ring-slate-200"
          >
            <div className="h-[400px] w-full">
              {data?.map?.embedUrl ? (
                <iframe
                  title={data?.map?.title}
                  src={data.map.embedUrl}
                  className="h-full w-full"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : null}
            </div>
          </motion.div>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            className="rounded-xl bg-white shadow-md ring-1 ring-slate-200"
          >
            <form
              aria-label={formConfig.ariaLabel}
              className="p-6 sm:p-8"
              onSubmit={handleSubmit}
            >
              <div className="grid gap-4 md:grid-cols-2">
                {fields.map((field) => {
                  const isTextArea = field.type === 'textarea'
                  const colSpanClass = field.colSpan === 2 ? 'md:col-span-2' : 'md:col-span-1'
                  const isRequired = requiredFieldNames.has(field.name)

                  return (
                    <label key={field.name} className={`${colSpanClass} block`}>
                      <span className="sr-only">{field.label}</span>
                      {isTextArea ? (
                        <textarea
                          name={field.name}
                          placeholder={field.placeholder}
                          rows={5}
                          className="w-full resize-none rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-light focus:ring-2 focus:ring-brand-light/20"
                          value={form[field.name] || ''}
                          onChange={handleChange}
                          required={isRequired}
                        />
                      ) : (
                        <input
                          name={field.name}
                          type={field.type}
                          placeholder={field.placeholder}
                          className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-light focus:ring-2 focus:ring-brand-light/20"
                          value={form[field.name] || ''}
                          onChange={handleChange}
                          required={isRequired}
                        />
                      )}
                    </label>
                  )
                })}
              </div>

              {error ? <div className="mt-4 text-sm text-red-600">{error}</div> : null}
              {success ? (
                <div className="mt-4 text-sm text-green-600">
                  {formConfig.successText || 'Sent successfully.'}
                </div>
              ) : null}

              <button
                type="submit"
                className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-brand-dark px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-light"
                disabled={loading}
              >
                {loading ? formConfig.loadingText || 'Sending...' : formConfig.buttonText}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
