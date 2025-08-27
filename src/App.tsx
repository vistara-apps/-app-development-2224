import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AppShell } from './components/layout/AppShell'
import { HomePage } from './pages/HomePage'
import { CreateEventPage } from './pages/CreateEventPage'
import { EventDetailsPage } from './pages/EventDetailsPage'
import { ScannerPage } from './pages/ScannerPage'
import { ClaimTicketPage } from './pages/ClaimTicketPage'

function App() {
  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create-event" element={<CreateEventPage />} />
        <Route path="/event/:eventId" element={<EventDetailsPage />} />
        <Route path="/scanner" element={<ScannerPage />} />
        <Route path="/claim/:eventId" element={<ClaimTicketPage />} />
      </Routes>
    </AppShell>
  )
}

export default App