import React from 'react'
import PageShell from '../components/layout/PageShell'
import CtaModal from '../components/layout/CtaModal'
import FloatingTips from '../components/layout/FloatingTips'
import Header from '../components/layout/Header'
import MenuModal from '../components/layout/MenuModal'
import ProjectHero from './shared/ProjectHero'
import NextProject from './shared/NextProject'
import LocationSection from './project-g/LocationSection'
import { PROJECTS } from '../data/projects'

export default function ProjectGPage() {
  const p = PROJECTS['project-g']
  return (
    <PageShell namespace="project-g">
      <Header theme="theme_on-color" wrap="theme_on-color" />
      <ProjectHero {...p} />
      <LocationSection />
      <div className="trigger-refresh" data-scroll-trigger="refresh" />
      <div className="trigger-refresh" data-scroll-trigger="refresh" />
      <NextProject current="project-g" next={PROJECTS['project-s']} />
      <CtaModal />
      <MenuModal />
      <FloatingTips />
    </PageShell>
  )
}
