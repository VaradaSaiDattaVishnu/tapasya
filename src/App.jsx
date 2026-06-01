import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Layout from './components/Layout'
import Home from './components/Home'
import PillarOverview from './components/PillarOverview'
import ModuleOverview from './components/ModuleOverview'
import LessonView from './components/LessonView'

/**
 * Placeholder pages for routes that exist but aren't built yet.
 * They get the same calm styling as the rest of the app.
 */
function PlaceholderPage({ title, description }) {
  return (
    <div className="max-w-reading mx-auto px-6 py-16">
      <h1 className="text-2xl font-semibold mb-3">{title}</h1>
      <p className="text-ink-secondary font-reading">{description}</p>
    </div>
  )
}

function ReviewPage() {
  return (
    <PlaceholderPage
      title="Review"
      description="Your spaced-repetition review session will appear here. Cards that are due will surface one at a time, at a pace you control."
    />
  )
}

function VaultPage() {
  return (
    <PlaceholderPage
      title="Vault"
      description="Your notes, organized by type: fleeting, literature, evergreen, and maps of content. Plain text that belongs to you."
    />
  )
}

function CheckinPage() {
  return (
    <PlaceholderPage
      title="Nervous System Check-in"
      description="A quiet moment to notice where you are: ventral, sympathetic, dorsal, or mixed. No judgment. Just noticing."
    />
  )
}

function SettingsPage() {
  return (
    <PlaceholderPage
      title="Settings"
      description="Dark mode, reduced motion, daily check-in preferences, and data management. Your data stays on your device."
    />
  )
}

function App() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="pillar/:pillarId" element={<PillarOverview />} />
          <Route path="pillar/:pillarId/:moduleSlug" element={<ModuleOverview />} />
          <Route path="pillar/:pillarId/:moduleSlug/:lessonSlug" element={<LessonView />} />
          <Route path="review" element={<ReviewPage />} />
          <Route path="vault" element={<VaultPage />} />
          <Route path="checkin" element={<CheckinPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}

export default App
