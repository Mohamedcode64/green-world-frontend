import React from 'react'
import { motion } from 'framer-motion'
import FloatingLeafDecor from '../motion/FloatingLeafDecor.jsx'

const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

function SocialIcon({ type }) {
  if (type === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
        <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H16.7V5.1c-.4-.1-1.5-.2-2.7-.2-2.7 0-4.5 1.6-4.5 4.6V11H6.8v3h2.7v8h4Z" />
      </svg>
    )
  }

  if (type === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
        <path d="M6.94 6.5a2.19 2.19 0 1 1 0-4.38 2.19 2.19 0 0 1 0 4.38ZM3.8 21.5h6.28V8.7H3.8v12.8Zm8.9-12.8h6.02v1.75h.09c.84-1.5 2.9-3.08 5.97-3.08 6.38 0 7.56 4.2 7.56 9.67v4.46h-6.28v-3.96c0-2.36-.04-5.39-3.29-5.39-3.29 0-3.79 2.57-3.79 5.22v4.13h-6.28V8.7Z" />
      </svg>
    )
  }

  if (type === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-4 w-4" fill="currentColor">
        <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2Zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9Zm10.75 1.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
      </svg>
    )
  }

  return null
}

function ContactIcon({ type }) {
  if (type === 'phone') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M6.6 2.8c.5-.5 1.2-.7 1.9-.4l2.4 1c.8.3 1.2 1.1 1 1.9l-.7 2.5c-.2.7 0 1.4.5 1.9l2.8 2.8c.5.5 1.2.7 1.9.5l2.5-.7c.8-.2 1.6.2 1.9 1l1 2.4c.3.7.1 1.4-.4 1.9l-1.3 1.3c-1 1-2.5 1.4-3.9 1C12.2 20.4 3.6 11.8 2.3 6c-.4-1.4 0-2.9 1-3.9L4.6 0.8Z" />
      </svg>
    )
  }

  if (type === 'email') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2Zm0 4 8 5 8-5V6l-8 5-8-5v2Z" />
      </svg>
    )
  }

  if (type === 'address') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
        <path d="M12 2a7 7 0 0 1 7 7c0 5.2-7 13-7 13S5 14.2 5 9a7 7 0 0 1 7-7Zm0 9.5A2.5 2.5 0 1 0 12 6.5a2.5 2.5 0 0 0 0 5Z" />
      </svg>
    )
  }

  return null
}

function NewsletterIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
      <path d="M3.4 20.6 22 12 3.4 3.4l-.2 7 12.2 1.6-12.2 1.6.2 7Z" />
    </svg>
  )
}

export default function Footer({ data }) {
  const posts = Array.isArray(data?.posts) ? data.posts : []
  const social = data?.company?.social || {}

  return (
    <footer>
      <section className="bg-brand-light py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
          >
            <div className="text-2xl font-bold tracking-tight sm:text-3xl">
              {data?.cta?.title}
            </div>
            <div className="mt-2 text-sm text-white/90 sm:text-base">
              {data?.cta?.description}
            </div>
          </motion.div>

          <motion.a
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.25 }}
            href={data?.cta?.buttonLink}
            className="inline-flex items-center justify-center rounded-md bg-white px-6 py-3 text-sm font-semibold text-brand-light shadow-sm transition-colors duration-200 hover:bg-brand-dark hover:text-white"
          >
            {data?.cta?.buttonText}
          </motion.a>
        </div>
      </section>

      <section className="relative overflow-hidden bg-brand-dark text-white">
        <FloatingLeafDecor variant="footer" />
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              {data?.company?.logo ? (
                <div className="flex items-center gap-3">
                  <img
                    src={data.company.logo}
                    alt=""
                    className="h-10 w-auto"
                    draggable={false}
                  />
                  {data?.company?.name ? (
                    <span className="text-lg font-bold tracking-tight text-white">
                      {data.company.name}
                    </span>
                  ) : null}
                </div>
              ) : null}

              <p className="mt-5 text-sm leading-relaxed text-white/70">
                {data?.company?.description}
              </p>

              <div className="mt-6 flex items-center gap-3 text-white/80">
                {social.facebook ? (
                  <a
                    href={social.facebook}
                    aria-label="Facebook"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors duration-200 hover:border-white/25 hover:bg-white/10"
                  >
                    <SocialIcon type="facebook" />
                  </a>
                ) : null}

                {social.linkedin ? (
                  <a
                    href={social.linkedin}
                    aria-label="LinkedIn"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors duration-200 hover:border-white/25 hover:bg-white/10"
                  >
                    <SocialIcon type="linkedin" />
                  </a>
                ) : null}

                {social.instagram ? (
                  <a
                    href={social.instagram}
                    aria-label="Instagram"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 transition-colors duration-200 hover:border-white/25 hover:bg-white/10"
                  >
                    <SocialIcon type="instagram" />
                  </a>
                ) : null}
              </div>

              {data?.company?.buttonText ? (
                <a
                  href={data?.company?.buttonLink}
                  className="mt-7 inline-flex items-center justify-center rounded-md border border-white/20 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:border-white/30 hover:bg-white/10"
                >
                  {data.company.buttonText}
                </a>
              ) : null}
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
            >
              <div className="text-lg font-bold">{data?.postsTitle}</div>

              <div className="mt-6 space-y-5">
                {posts.slice(0, 3).map((p, idx) => (
                  <a
                    key={`${p.title || 'post'}-${idx}`}
                    href={p.link}
                    className="block"
                  >
                    <div className="text-[10px] font-semibold uppercase tracking-widest text-brand-light">
                      {p.category}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-white/90 transition-colors duration-200 hover:text-brand-light">
                      {p.title}
                    </div>
                  </a>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-2xl bg-white/5 p-7 ring-1 ring-white/10"
            >
              <div className="text-lg font-bold">{data?.contact?.title}</div>

              <div className="mt-6 space-y-4 text-sm text-white/80">
                {data?.contact?.phone ? (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 text-brand-light">
                      <ContactIcon type="phone" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white/70">
                        {data?.contact?.phoneLabel}
                      </div>
                      <div className="mt-1 text-white/90">{data.contact.phone}</div>
                    </div>
                  </div>
                ) : null}

                {data?.contact?.address ? (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 text-brand-light">
                      <ContactIcon type="address" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white/70">
                        {data?.contact?.addressLabel}
                      </div>
                      <div className="mt-1 text-white/90">{data.contact.address}</div>
                    </div>
                  </div>
                ) : null}

                {data?.contact?.email ? (
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 text-brand-light">
                      <ContactIcon type="email" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold text-white/70">
                        {data?.contact?.emailLabel}
                      </div>
                      <div className="mt-1 text-white/90">{data.contact.email}</div>
                    </div>
                  </div>
                ) : null}
              </div>
            </motion.div>
          </div>

          <div className="mt-14 border-t border-white/10 pt-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div className="text-sm text-white/70">{data?.bottom?.copyright}</div>

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between md:justify-end md:gap-8">
                <div className="flex items-center gap-5 text-sm text-white/70">
                  {data?.bottom?.privacyLink ? (
                    <a
                      href={data.bottom.privacyLink}
                      className="transition-colors duration-200 hover:text-white"
                    >
                      {data?.bottom?.privacyText}
                    </a>
                  ) : null}

                  {data?.bottom?.termsLink ? (
                    <a
                      href={data.bottom.termsLink}
                      className="transition-colors duration-200 hover:text-white"
                    >
                      {data?.bottom?.termsText}
                    </a>
                  ) : null}
                </div>

                {data?.bottom?.newsletterPlaceholder ? (
                  <form className="relative w-full sm:w-72" onSubmit={(e) => e.preventDefault()}>
                    <input
                      type="email"
                      placeholder={data.bottom.newsletterPlaceholder}
                      className="w-full rounded-md bg-white/5 px-4 py-2.5 pr-12 text-sm text-white placeholder:text-white/40 ring-1 ring-white/10 outline-none focus:ring-2 focus:ring-brand-light"
                    />
                    <button
                      type="submit"
                      aria-label={data?.bottom?.newsletterAriaLabel}
                      className="absolute right-1 top-1/2 -translate-y-1/2 rounded-md bg-brand-light p-2 text-white transition-colors duration-200 hover:brightness-95"
                    >
                      <NewsletterIcon />
                    </button>
                  </form>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>
    </footer>
  )
}
