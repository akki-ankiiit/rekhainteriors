import React from 'react'
import PageShell from '../components/layout/PageShell'
import CtaModal from '../components/layout/CtaModal'
import Footer from '../components/layout/Footer'
import Header from '../components/layout/Header'
import MenuModal from '../components/layout/MenuModal'
import ContactSection from './contact/ContactSection'

export default function ContactPage() {
  return (
    <PageShell namespace="contact">
      <Header theme="theme_on-light" />
      <ContactSection />
      <Footer />
      <CtaModal />
      <MenuModal />
    </PageShell>
  )
}
