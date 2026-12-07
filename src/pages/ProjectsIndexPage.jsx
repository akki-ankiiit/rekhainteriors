import React from 'react'
import PageShell from '../components/layout/PageShell'
import CtaModal from '../components/layout/CtaModal'
import FloatingTips from '../components/layout/FloatingTips'
import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import MenuModal from '../components/layout/MenuModal'
import ProjectsHeroSection from './projects/ProjectsHeroSection'
import ProjectsSection from './projects/ProjectsSection'
import CtaSection from './projects/CtaSection'

export default function ProjectsIndexPage() {
  return (
    <PageShell namespace="projects">
      <Header theme="theme_on-light" />
      <ProjectsHeroSection />
      <ProjectsSection />
      <CtaSection />
      <Footer />
      <FloatingTips />
      <CtaModal />
      <MenuModal />
    </PageShell>
  )
}
