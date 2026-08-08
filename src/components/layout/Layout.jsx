import React from 'react'
import { Outlet } from 'react-router-dom'
import { useLanguage } from '../../i18n/LanguageContext'

import Navbar from './Navbar.jsx'
import SearchOverlay from './SearchOverlay.jsx'
import Footer from './Footer.jsx'

import { footerSection } from '../../config/footer.config.js'

export default function Layout() {
  const [openSearch, setOpenSearch] = React.useState(false)
  const { language } = useLanguage()

  return (
    <div className={`min-h-screen bg-white overflow-x-hidden`} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <Navbar setOpenSearch={setOpenSearch} />
      <SearchOverlay openSearch={openSearch} setOpenSearch={setOpenSearch} />
      <Outlet />
      <Footer data={footerSection[language] || footerSection['en']} />
    </div>
  )
}
