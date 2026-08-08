import React from 'react'
import { useLanguage } from '../i18n/LanguageContext'

import HomeHero from '../components/home/HomeHero'
import HomeAbout from '../components/home/HomeAbout'
import HomeStats from '../components/home/HomeStats'
import HomeFeaturedProducts from '../components/home/HomeFeaturedProducts'
import HomeWhyChoose from '../components/home/HomeWhyChoose'
import HomeQuality from '../components/home/HomeQuality'
import HomeTestimonials from '../components/home/HomeTestimonials'
import HomeCTA from '../components/home/HomeCTA'
import FloatingLeafDecor from '../components/motion/FloatingLeafDecor.jsx'

export default function Home() {
  const { language } = useLanguage()

  // key={language} forces clean remount of slider-based sections on language switch
  return (
    <main key={language} className="relative">
      <FloatingLeafDecor variant="home" />
      {/* 1 — Hero Slider */}
      <HomeHero />

      {/* 2 — About / Intro */}
      <HomeAbout />

      {/* 3 — Why Green World / Stats */}
      <HomeStats />

      {/* 4 — Featured Products (real data from API) */}
      <HomeFeaturedProducts />

      {/* 5 — Why Choose Us */}
      <HomeWhyChoose />

      {/* 6 — Quality / Certifications */}
      <HomeQuality />

      {/* 7 — Clients / Testimonials */}
      <HomeTestimonials />

      {/* 8 — Final CTA */}
      <HomeCTA />
    </main>
  )
}
