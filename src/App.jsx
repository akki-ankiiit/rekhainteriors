import React, { Suspense, lazy } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Shell from './components/layout/Shell'
import { ModalProvider } from './components/layout/ModalContext'
import ScrollManager from './components/ScrollManager'
import HomePage from './pages/HomePage'
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ProjectsIndexPage = lazy(() => import('./pages/ProjectsIndexPage'))
const ContactPage = lazy(() => import('./pages/ContactPage'))
const ProjectJPage = lazy(() => import('./pages/ProjectJPage'))
const ProjectSPage = lazy(() => import('./pages/ProjectSPage'))
const TheDenPage = lazy(() => import('./pages/TheDenPage'))
const ProjectGPage = lazy(() => import('./pages/ProjectGPage'))

export default function App() {
  return (
    <ModalProvider>
      <Shell>
        <ScrollManager />
        <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsIndexPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/projects/aangan-residence" element={<ProjectJPage />} />
          <Route path="/projects/sukoon-residence" element={<ProjectSPage />} />
          <Route path="/projects/the-diwan" element={<TheDenPage />} />
          <Route path="/projects/gulmohar-residence" element={<ProjectGPage />} />
          <Route path="/projects/project-j" element={<Navigate to="/projects/aangan-residence" replace />} />
          <Route path="/projects/project-s" element={<Navigate to="/projects/sukoon-residence" replace />} />
          <Route path="/projects/the-den" element={<Navigate to="/projects/the-diwan" replace />} />
          <Route path="/projects/project-g" element={<Navigate to="/projects/gulmohar-residence" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </Suspense>
      </Shell>
    </ModalProvider>
  )
}
