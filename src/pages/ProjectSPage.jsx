import React from 'react'
import PageShell from '../components/layout/PageShell'
import CtaModal from '../components/layout/CtaModal'
import FloatingTips from '../components/layout/FloatingTips'
import Header from '../components/layout/Header'
import MenuModal from '../components/layout/MenuModal'
import ProjectHero from './shared/ProjectHero'
import NextProject from './shared/NextProject'
import { PROJECTS } from '../data/projects'
import OverviewSection from './project-s/OverviewSection'
import AmenSection from './project-s/AmenSection'
import MasterSection from './project-s/MasterSection'
import InsideSection from './project-s/InsideSection'
import ConstSection from './shared/ConstSection'
import ImgMapSection from './project-s/ImgMapSection'
import ProjectCtaSection from './shared/ProjectCtaSection'
import LightboxModal from './shared/LightboxModal'
import TipCards1 from './project-s/TipCards1'
import TipCards2 from './project-s/TipCards2'
import TipModals1 from './project-s/TipModals1'
import TipModals2 from './project-s/TipModals2'
import VideoModal from './shared/VideoModal'

export default function ProjectSPage() {
  return (
    <PageShell namespace="project-s">
      <Header theme="theme_on-color" wrap="theme_on-color" />
      <ProjectHero {...PROJECTS['project-s']} />
      <OverviewSection />
      <AmenSection />
      <div className="trigger-refresh" data-scroll-trigger="refresh" />
      <MasterSection />
      <div className="trigger-refresh" data-scroll-trigger="refresh" />
      <InsideSection />
      <ConstSection />
      <ImgMapSection />
      <ProjectCtaSection />
      <NextProject current="project-s" next={PROJECTS['project-j']} />
      <CtaModal />
      <MenuModal />
      <LightboxModal title={PROJECTS['project-s'].title} />
      <FloatingTips />
      <TipCards1 />
      <TipCards2 />
      <TipModals1 />
      <TipModals2 />
      <VideoModal />
    </PageShell>
  )
}
