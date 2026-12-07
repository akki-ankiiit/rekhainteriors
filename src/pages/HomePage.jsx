import React from 'react'
import PageShell from '../components/layout/PageShell'
import CtaModal from '../components/layout/CtaModal'
import FloatingTips from '../components/layout/FloatingTips'
import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import MenuModal from '../components/layout/MenuModal'
import HeroSection from './home/HeroSection'
import AboutSection from './home/AboutSection'
import MissionSection from './home/MissionSection'
import ProjectsSection from './home/ProjectsSection'
import ArchSection from './home/ArchSection'
import PurposeSection from './home/PurposeSection'
import ServicesSection from './home/ServicesSection'
import CtaSection from './home/CtaSection'

export default function HomePage() {
  return (
    <PageShell namespace="home">
      <Header theme="theme_on-dark" wrap="theme_on-color" />
      <HeroSection />
      <AboutSection />
      <MissionSection />
      <ProjectsSection />
      <ArchSection />
      <PurposeSection />
      <ServicesSection />
      <CtaSection />
      <Footer />
      <FloatingTips />
      <CtaModal />
      <MenuModal />
    </PageShell>
  )
}
