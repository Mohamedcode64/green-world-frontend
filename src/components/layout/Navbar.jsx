import React from 'react'
import { Link, NavLink as RouterNavLink } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'
import { useFavoritesCount } from '../../hooks/useFavorites.js'

import logo from '../../assets/images/logo.png'

import { siteInfo, socialLinks } from '../../config/siteConfig'

const LINKS = [
  { labelKey: 'nav.home', href: '/' },
  {
    labelKey: 'nav.aboutUs',
    href: '/about',
    dropdown: [
      { labelKey: 'nav.companyProfile', href: '/about/company-profile' },
      { labelKey: 'nav.presidentSpeech', href: '/about/president-speech' },
      { labelKey: 'nav.companyEvents', href: '/about/company-events' },
      { labelKey: 'nav.companyCulture', href: '/about/company-culture' },
      { labelKey: 'nav.healthConcept', href: '/about/health-concept' },
      { labelKey: 'nav.companyStrengths', href: '/about/company-strengths' },
      { labelKey: 'nav.leaders', href: '/about/leaders' },
      { labelKey: 'nav.honorCertificate', href: '/about/honor-certificate' },
    ],
  },
  {
    labelKey: 'nav.business',
    href: '/business',
    dropdown: [
      { labelKey: 'nav.businessModel', href: '/business/business-model' },
      { labelKey: 'nav.companyStrengths', href: '/business/company-strengths' },
      { labelKey: 'nav.consumerProtection', href: '/business/consumer-protection' },
      { labelKey: 'nav.trainingCenter', href: '/business/training' },
      { labelKey: 'nav.service', href: '/business/service' },
      { labelKey: 'nav.suggestedMailbox', href: '/business/suggested-mailbox' },
    ],
  },
  { labelKey: 'nav.shop', href: '/shop' },
  { labelKey: 'nav.blogs', href: '/blog' },
]

function HeartOutlineIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s-7-4.35-9.5-8.5C.6 9.02 2.44 5.5 6.2 5.5c1.93 0 3.3 1 3.8 1.7.5-.7 1.87-1.7 3.8-1.7 3.76 0 5.6 3.52 3.7 7-2.5 4.15-9.5 8.5-9.5 8.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function IconButton({ label, onClick, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="group inline-flex h-10 w-10 items-center justify-center rounded-full transition duration-300 hover:scale-110"
    >
      <span className="text-slate-700 transition duration-300 group-hover:text-brand-light">
        {children}
      </span>
    </button>
  )
}

function MenuIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 12h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 6l-12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M21 21l-4.3-4.3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v3H8v3h3v6h3v-6h3l1-3h-4V9c0-.6.4-1 1-1Z"
        fill="currentColor"
      />
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M18.9 2H22l-6.8 7.8L23 22h-6.7l-5.2-6.7L5.1 22H2l7.3-8.4L1 2h6.9l4.7 6.1L18.9 2Zm-1.2 18h1.7L7 3.9H5.2l12.5 16.1Z"
        fill="currentColor"
      />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.5 6.7A2.2 2.2 0 1 1 6.5 2.3a2.2 2.2 0 0 1 0 4.4ZM4.6 21.7V8.7h3.8v13H4.6Zm6.3 0V8.7h3.6v1.8h.1c.5-1 1.8-2.1 3.8-2.1 4 0 4.8 2.6 4.8 6v7.3h-3.8v-6.5c0-1.6 0-3.6-2.2-3.6s-2.5 1.7-2.5 3.5v6.6h-3.7Z"
        fill="currentColor"
      />
    </svg>
  )
}

function GlobeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" />
      <path d="M2 12h20" stroke="currentColor" strokeWidth="2" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

function LogoMark() {
  return (
    <img
      src={logo}
      alt={siteInfo.name}
      className="h-10 w-10 object-contain"
      draggable={false}
    />
  )
}

function NavLink({ label, active = false, onClick, href }) {
  const baseClasses =
    'group relative px-2 py-2 text-[15px] font-medium transition duration-300 hover:text-brand-light'

  function underline(isActive) {
    return (
      <span
        className={`absolute left-2 right-2 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-brand-light transition-transform duration-300 group-hover:scale-x-100 ${
          isActive ? 'scale-x-100 bg-brand-dark' : ''
        }`}
      />
    )
  }

  if (typeof href === 'string' && href.startsWith('/')) {
    return (
      <RouterNavLink
        to={href}
        end={href === '/'}
        onClick={onClick}
        className={({ isActive }) => `${baseClasses} ${isActive ? 'text-brand-dark' : 'text-slate-700'}`}
      >
        {({ isActive }) => (
          <>
            <span>{label}</span>
            {underline(isActive)}
          </>
        )}
      </RouterNavLink>
    )
  }

  if (typeof href === 'string' && href.startsWith('#')) {
    return (
      <Link to={`/${href}`} onClick={onClick} className={`${baseClasses} ${active ? 'text-brand-dark' : 'text-slate-700'}`}>
        <span>{label}</span>
        {underline(false)}
      </Link>
    )
  }

  return (
    <button type="button" onClick={onClick} className={`${baseClasses} ${active ? 'text-brand-dark' : 'text-slate-700'}`}>
      <span>{label}</span>
      {underline(active)}
    </button>
  )
}

export default function Navbar({ active = 'Home', setOpenSearch }) {
  const { language, changeLanguage, t } = useLanguage()
  const favoritesCount = useFavoritesCount()
  const [scrolled, setScrolled] = React.useState(false)
  const [openDropdown, setOpenDropdown] = React.useState(null)
  const [openLang, setOpenLang] = React.useState(false)
  const [mobileOpen, setMobileOpen] = React.useState(false)
  const headerRef = React.useRef(null)

  React.useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  React.useEffect(() => {
    function onPointerDown(e) {
      if (!headerRef.current) return
      if (!headerRef.current.contains(e.target)) {
        setOpenDropdown(null)
        setOpenLang(false)
        setMobileOpen(false)
      }
    }

    window.addEventListener('pointerdown', onPointerDown)
    return () => window.removeEventListener('pointerdown', onPointerDown)
  }, [])

  function closeAll() {
    setOpenDropdown(null)
    setOpenLang(false)
    setMobileOpen(false)
  }

  const toggleLanguage = (lang) => {
    changeLanguage(lang)
    closeAll()
  }

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-white transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_10px_30px_rgba(2,6,23,0.08)]' : 'shadow-none'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Link to="/" className="flex items-center gap-3" onClick={closeAll}>
          <LogoMark />
          <div className="text-[15px] font-semibold tracking-wide text-slate-900">
            {siteInfo.name}
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex">
          {LINKS.map((l) => {
            if (l.dropdown) {
              return (
                <div key={l.labelKey} className="relative" onMouseEnter={() => setOpenDropdown(l.labelKey)} onMouseLeave={() => setOpenDropdown(null)}>
                  <NavLink
                    label={t(l.labelKey)}
                    active={active === t(l.labelKey)}
                    href={l.href}
                    onClick={() => {
                      if (l.href === '#') {
                        setOpenDropdown(openDropdown === l.labelKey ? null : l.labelKey)
                      } else {
                        closeAll()
                      }
                    }}
                  />
                  <div
                    className={`absolute ${language === 'ar' ? 'right-0' : 'left-0'} top-full mt-2 w-56 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_20px_60px_rgba(2,6,23,0.10)] transition duration-300 ${
                      openDropdown === l.labelKey ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
                    }`}
                  >
                    <div className="p-2">
                      {l.dropdown.map((d) => (
                        d.href.startsWith('/') ? (
                          <Link
                            key={d.labelKey}
                            to={d.href}
                            onClick={closeAll}
                            className="block rounded-xl px-3 py-2 text-sm text-slate-700 transition duration-300 hover:bg-brand-dark/5 hover:text-brand-accent"
                          >
                            {t(d.labelKey)}
                          </Link>
                        ) : (
                          <Link
                            key={d.labelKey}
                            to={`/${d.href}`}
                            onClick={closeAll}
                            className="block rounded-xl px-3 py-2 text-sm text-slate-700 transition duration-300 hover:bg-brand-dark/5 hover:text-brand-accent"
                          >
                            {t(d.labelKey)}
                          </Link>
                        )
                      ))}
                    </div>
                  </div>
                </div>
              )
            }

            return (
              <NavLink
                key={l.labelKey}
                label={t(l.labelKey)}
                active={active === t(l.labelKey)}
                href={l.href}
                onClick={closeAll}
              />
            )
          })}
        </nav>

        <div className="flex items-center gap-2">
          {/* Desktop/Tablet Language Switcher */}
          <div className="hidden lg:block relative">
            <button
              type="button"
              className="flex items-center gap-1.5 px-2 py-2 text-[14px] font-medium text-slate-700 transition duration-300 hover:text-brand-light"
              onClick={() => setOpenLang(!openLang)}
            >
              <GlobeIcon />
              <span className="leading-none">{language === 'ar' ? 'ar' : 'en'}</span>
            </button>
            <div
              className={`absolute ${language === 'ar' ? 'left-0' : 'right-0'} top-full mt-2 w-32 overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-[0_20px_60px_rgba(2,6,23,0.10)] transition duration-300 ${
                openLang ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-1 opacity-0'
              }`}
            >
              <div className="p-2">
                <button
                  type="button"
                  onClick={() => toggleLanguage('ar')}
                  className={`block w-full text-start rounded-xl px-3 py-2 text-sm transition duration-300 hover:bg-brand-dark/5 hover:text-brand-accent ${language === 'ar' ? 'text-brand-light font-bold' : 'text-slate-700'}`}
                >
                  {t('lang.ar')}
                </button>
                <button
                  type="button"
                  onClick={() => toggleLanguage('en')}
                  className={`block w-full text-start rounded-xl px-3 py-2 text-sm transition duration-300 hover:bg-brand-dark/5 hover:text-brand-accent ${language === 'en' ? 'text-brand-light font-bold' : 'text-slate-700'}`}
                >
                  {t('lang.en')}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:hidden">
            <button
              type="button"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              onClick={() => {
                setMobileOpen((v) => !v)
                setOpenDropdown(false)
                setOpenLang(false)
              }}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition duration-300 hover:text-brand-light"
            >
              {mobileOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>

          <IconButton
            label={t('btn.search')}
            onClick={() => {
              closeAll()
              setOpenSearch?.(true)
            }}
          >
            <SearchIcon />
          </IconButton>

          <Link
            to="/favorites"
            onClick={closeAll}
            aria-label="Favorites"
            className="group relative inline-flex h-10 w-10 items-center justify-center rounded-full transition duration-300 hover:scale-110"
          >
            <span className="text-slate-700 transition duration-300 group-hover:text-brand-light">
              <HeartOutlineIcon />
            </span>
            {favoritesCount > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 inline-flex min-w-[18px] items-center justify-center rounded-full bg-brand-light px-1.5 text-[10px] font-bold text-white">
                {favoritesCount}
              </span>
            ) : null}
          </Link>
          <a
            href={socialLinks.facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="group hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full transition duration-300 hover:scale-110"
          >
            <span className="text-slate-700 transition duration-300 group-hover:text-brand-light">
              <FacebookIcon />
            </span>
          </a>

          <Link
            to="/contact"
            onClick={closeAll}
            className="ml-2 hidden rounded-full bg-brand-dark px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-light lg:inline-flex"
          >
            {t('btn.contactUs')}
          </Link>
        </div>
      </div>

      <div
        className={`lg:hidden ${
          mobileOpen ? 'block' : 'hidden'
        } border-t border-slate-100 bg-white`}
      >
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-2">
            
            {/* Mobile Language Switcher */}
            <div className="flex bg-slate-50 rounded-xl p-1 mb-2">
              <button
                type="button"
                onClick={() => changeLanguage('ar')}
                className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${language === 'ar' ? 'bg-white shadow-sm text-brand-dark' : 'text-slate-500'}`}
              >
                {t('lang.ar')}
              </button>
              <button
                type="button"
                onClick={() => changeLanguage('en')}
                className={`flex-1 rounded-lg py-2 text-sm font-medium transition-colors ${language === 'en' ? 'bg-white shadow-sm text-brand-dark' : 'text-slate-500'}`}
              >
                {t('lang.en')}
              </button>
            </div>

            {LINKS.map((l) => {
              if (l.dropdown) {
                return (
                  <div key={l.labelKey} className="">
                    <div className="flex w-full items-center justify-between rounded-xl text-[15px] font-medium text-slate-800 transition duration-300">
                      {l.href !== '#' ? (
                        <Link to={l.href} className="flex-1 py-3 px-3 hover:bg-slate-100 rounded-xl" onClick={closeAll}>
                          {t(l.labelKey)}
                        </Link>
                      ) : (
                        <button type="button" className="flex-1 text-start py-3 px-3 hover:bg-slate-100 rounded-xl" onClick={() => setOpenDropdown(openDropdown === l.labelKey ? null : l.labelKey)}>
                          {t(l.labelKey)}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setOpenDropdown(openDropdown === l.labelKey ? null : l.labelKey)}
                        className="px-4 py-3 hover:bg-slate-100 rounded-xl"
                      >
                        <span className="text-slate-500">{openDropdown === l.labelKey ? '−' : '+'}</span>
                      </button>
                    </div>
                    <div className={`${openDropdown === l.labelKey ? 'block' : 'hidden'} px-2`}
                    >
                      {l.dropdown.map((d) => (
                        d.href.startsWith('/') ? (
                          <Link
                            key={d.labelKey}
                            to={d.href}
                            onClick={closeAll}
                            className="block rounded-xl px-3 py-2 text-sm text-slate-700 transition duration-300 hover:bg-slate-100 hover:text-brand-accent"
                          >
                            {t(d.labelKey)}
                          </Link>
                        ) : (
                          <Link
                            key={d.labelKey}
                            to={`/${d.href}`}
                            onClick={closeAll}
                            className="block rounded-xl px-3 py-2 text-sm text-slate-700 transition duration-300 hover:bg-slate-100 hover:text-brand-accent"
                          >
                            {t(d.labelKey)}
                          </Link>
                        )
                      ))}
                    </div>
                  </div>
                )
              }

              return (
                <RouterNavLink
                  key={l.labelKey}
                  to={l.href.startsWith('/') ? l.href : `/${l.href}`}
                  end={l.href === '/'}
                  onClick={closeAll}
                  className={({ isActive }) =>
                    `relative rounded-xl px-3 py-3 text-start text-[15px] font-medium text-slate-800 transition duration-300 hover:bg-slate-100 ${
                      isActive ? 'bg-slate-50 text-brand-dark' : ''
                    }`
                  }
                >
                  {t(l.labelKey)}
                </RouterNavLink>
              )
            })}

            <Link
              to="/contact"
              onClick={closeAll}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-brand-dark px-5 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-light"
            >
              {t('btn.contactUs')}
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}
