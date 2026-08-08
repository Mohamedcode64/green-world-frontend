import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import ScrollToTop from './components/layout/ScrollToTop.jsx'

import Layout from './components/layout/Layout.jsx'
import { LanguageProvider } from './i18n/LanguageContext.jsx'

import Home from './pages/Home.jsx'
import Contact from './pages/Contact.jsx'
import BlogGrid from './pages/BlogGrid.jsx'
import BlogDetails from './pages/BlogDetails.jsx'
import Shop from './pages/Shop.jsx'
import ShopCategory from './pages/ShopCategory.jsx'
import ProductDetails from './pages/ProductDetails.jsx'
import SearchResults from './pages/SearchResults.jsx'
import Favorites from './pages/Favorites.jsx'

import Business from './pages/business/Business.jsx'
import BusinessModel from './pages/business/BusinessModel.jsx'
import CompanyStrengthsBusiness from './pages/business/CompanyStrengths.jsx'
import ConsumerProtection from './pages/business/ConsumerProtection.jsx'
import TrainingCenter from './pages/business/TrainingCenter.jsx'
import Service from './pages/business/Service.jsx'
import SuggestedMailbox from './pages/business/SuggestedMailbox.jsx'

import About from './pages/about/About.jsx'
import CompanyProfile from './pages/about/CompanyProfile.jsx'
import PresidentSpeech from './pages/about/PresidentSpeech.jsx'
import CompanyEvents from './pages/about/CompanyEvents.jsx'
import CompanyCulture from './pages/about/CompanyCulture.jsx'
import HealthConcept from './pages/about/HealthConcept.jsx'
import CompanyStrengthsAbout from './pages/about/CompanyStrengths.jsx'
import Leaders from './pages/about/Leaders.jsx'
import HonorCertificate from './pages/about/HonorCertificate.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/search" element={<SearchResults />} />

            <Route path="/about" element={<About />} />
            <Route path="/about/company-profile" element={<CompanyProfile />} />
            <Route path="/about/president-speech" element={<PresidentSpeech />} />
            <Route path="/about/company-events" element={<CompanyEvents />} />
            <Route path="/about/company-culture" element={<CompanyCulture />} />
            <Route path="/about/health-concept" element={<HealthConcept />} />
            <Route path="/about/company-strengths" element={<CompanyStrengthsAbout />} />
            <Route path="/about/leaders" element={<Leaders />} />
            <Route path="/about/honor-certificate" element={<HonorCertificate />} />

            <Route path="/business" element={<Business />} />
            <Route path="/business/business-model" element={<BusinessModel />} />
            <Route path="/business/company-strengths" element={<CompanyStrengthsBusiness />} />
            <Route path="/business/consumer-protection" element={<ConsumerProtection />} />
            <Route path="/business/training" element={<TrainingCenter />} />
            <Route path="/business/service" element={<Service />} />
            <Route path="/business/suggested-mailbox" element={<SuggestedMailbox />} />
            <Route path="/shop/:categorySlug" element={<ShopCategory />} />
            <Route path="/shop/:categorySlug/:productSlug" element={<ProductDetails />} />
            <Route path="/blog" element={<BlogGrid />} />
            <Route path="/blog/:slug" element={<BlogDetails />} />
          </Route>
        </Routes>
      </LanguageProvider>
    </BrowserRouter>
  )
}
