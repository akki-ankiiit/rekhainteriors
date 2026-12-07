import React from 'react'
import PageShell from '../components/layout/PageShell'
import CtaModal from '../components/layout/CtaModal'
import FloatingTips from '../components/layout/FloatingTips'
import Header from '../components/layout/Header'
import MenuModal from '../components/layout/MenuModal'
import ProjectHero from './shared/ProjectHero'
import NextProject from './shared/NextProject'
import { PROJECTS } from '../data/projects'
import OverviewSection from './project-j/OverviewSection'
import AmenSection from './project-j/AmenSection'
import MasterSection from './project-j/MasterSection'
import InsideSection from './project-j/InsideSection'
import ConstSection from './shared/ConstSection'
import ImgMapSection from './project-j/ImgMapSection'
import ProjectCtaSection from './shared/ProjectCtaSection'
import LightboxModal from './shared/LightboxModal'
import TipCards1 from './project-j/TipCards1'
import TipCards2 from './project-j/TipCards2'
import TipModals1 from './project-j/TipModals1'
import TipModals2 from './project-j/TipModals2'
import VideoModal from './shared/VideoModal'

export default function ProjectJPage() {
  return (
    <PageShell namespace="project-j">
      <Header theme="theme_on-color" wrap="theme_on-color" />
      <ProjectHero {...PROJECTS['project-j']} />
      <OverviewSection />
      <AmenSection />
      <div className="trigger-refresh" data-scroll-trigger="refresh" />
      <MasterSection />
      <div className="trigger-refresh" data-scroll-trigger="refresh" />
      <InsideSection />
      <ConstSection />
      <ImgMapSection />
      <ProjectCtaSection />
      <NextProject current="project-j" next={PROJECTS['the-den']} />
      <CtaModal />
      <MenuModal />
      <LightboxModal title={PROJECTS['project-j'].title} />
      <FloatingTips />
      <TipCards1 />
      <TipCards2 />
      <TipModals1 />
      <TipModals2 />
      <VideoModal />
    </PageShell>
  )
}
