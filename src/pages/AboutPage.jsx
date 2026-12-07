import React from 'react'
import PageShell from '../components/layout/PageShell'
import CtaModal from '../components/layout/CtaModal'
import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import MenuModal from '../components/layout/MenuModal'
import AboutHeroSection from './about/AboutHeroSection'
import AboutSection from './about/AboutSection'
import OurValuesSection from './about/OurValuesSection'
import PartnershipSection from './about/PartnershipSection'
import CtaSection from './about/CtaSection'

export default function AboutPage() {
  return (
    <PageShell namespace="about">
      <Header theme="theme_on-color" />
      <AboutHeroSection />
      <AboutSection />
      <OurValuesSection />
      <PartnershipSection />
      <CtaSection />
      <Footer />
      <CtaModal />
      <MenuModal />
    </PageShell>
  )
}
