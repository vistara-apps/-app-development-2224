import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Dashboard } from './pages/Dashboard'
import { CreateEvent } from './pages/CreateEvent'
import { EventDetails } from './pages/EventDetails'
import { TicketClaim } from './pages/TicketClaim'
import { Scanner } from './pages/Scanner'
import { EventProvider } from './context/EventContext'

function App() {
  return (
    <EventProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/create-event" element={<CreateEvent />} />
          <Route path="/event/:eventId" element={<EventDetails />} />
          <Route path="/claim/:claimId" element={<TicketClaim />} />
          <Route path="/scanner" element={<Scanner />} />
        </Routes>
      </Layout>
    </EventProvider>
  )
}

export default App