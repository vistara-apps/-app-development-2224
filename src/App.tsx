import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { Dashboard } from './pages/Dashboard'
import { CreateEvent } from './pages/CreateEvent'
import { EventDetails } from './pages/EventDetails'
import { ScanTicket } from './pages/ScanTicket'
import { ClaimTicket } from './pages/ClaimTicket'

function App() {
  return (
    <Router>
      <AppShell>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create-event" element={<CreateEvent />} />
          <Route path="/event/:eventId" element={<EventDetails />} />
          <Route path="/scan" element={<ScanTicket />} />
          <Route path="/claim/:eventId" element={<ClaimTicket />} />
        </Routes>
      </AppShell>
    </Router>
  )
}

export default App