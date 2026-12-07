import React from 'react'
import PageShell from '../components/layout/PageShell'
import CtaModal from '../components/layout/CtaModal'
import FloatingTips from '../components/layout/FloatingTips'
import Header from '../components/layout/Header'
import MenuModal from '../components/layout/MenuModal'
import ProjectHero from './shared/ProjectHero'
import NextProject from './shared/NextProject'
import { PROJECTS } from '../data/projects'
import OverviewSection from './the-den/OverviewSection'
import AmenSection from './the-den/AmenSection'
import InsideSection from './the-den/InsideSection'
import LightboxModal from './shared/LightboxModal'
import EmptyTips from './shared/EmptyTips'
import VideoModal from './shared/VideoModal'

export default function TheDenPage() {
  return (
    <PageShell namespace="the-den">
      <Header theme="theme_on-color" wrap="theme_on-color" />
      <ProjectHero {...PROJECTS['the-den']} />
      <OverviewSection />
      <AmenSection />
      <div className="trigger-refresh" data-scroll-trigger="refresh" />
      <div className="trigger-refresh" data-scroll-trigger="refresh" />
      <InsideSection />
      <NextProject current="the-den" next={PROJECTS['project-s']} />
      <CtaModal />
      <MenuModal />
      <LightboxModal title={PROJECTS['the-den'].title} />
      <FloatingTips />
      <EmptyTips />
      <VideoModal />
    </PageShell>
  )
}
