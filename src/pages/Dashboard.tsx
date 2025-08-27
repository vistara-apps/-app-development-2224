import React from 'react'
import { Link } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { Plus, Calendar, Users, Ticket } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { useEventContext } from '../context/EventContext'
import { formatDate } from '../lib/utils'

export function Dashboard() {
  const { connected } = useWallet()
  const { events, tickets } = useEventContext()

  if (!connected) {
    return (
      <div className="text-center py-12">
        <Ticket className="h-24 w-24 text-primary mx-auto mb-6" />
        <h1 className="text-display mb-4">Welcome to SolanaTicket Master</h1>
        <p className="text-body text-textSecondary mb-8 max-w-2xl mx-auto">
          Create, distribute, and verify Solana-based NFT tickets with ease. 
          Connect your wallet to get started with secure, blockchain-verified ticketing.
        </p>
        <p className="text-body text-textSecondary">
          Please connect your Solana wallet to continue.
        </p>
      </div>
    )
  }

  const totalEvents = events.length
  const totalTickets = tickets.length
  const scannedTickets = tickets.filter(t => t.isScanned).length

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-display mb-2">Dashboard</h1>
          <p className="text-body text-textSecondary">
            Manage your events and track ticket sales
          </p>
        </div>
        <Link to="/create-event">
          <Button size="lg" className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Create Event
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Events</CardTitle>
            <Calendar className="h-4 w-4 text-textSecondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalEvents}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tickets Minted</CardTitle>
            <Ticket className="h-4 w-4 text-textSecondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalTickets}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tickets Scanned</CardTitle>
            <Users className="h-4 w-4 text-textSecondary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scannedTickets}</div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Events */}
      <div>
        <h2 className="text-headline mb-6">Recent Events</h2>
        {events.length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <Calendar className="h-12 w-12 text-textSecondary mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No events yet</h3>
              <p className="text-textSecondary mb-6">
                Create your first event to start minting tickets
              </p>
              <Link to="/create-event">
                <Button>Create Your First Event</Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.slice(0, 6).map((event) => {
              const eventTickets = tickets.filter(t => t.eventId === event.eventId)
              return (
                <Link key={event.eventId} to={`/event/${event.eventId}`}>
                  <Card variant="event" className="h-full">
                    <CardHeader>
                      <CardTitle className="text-lg">{event.eventName}</CardTitle>
                      <p className="text-sm text-textSecondary">
                        {formatDate(event.eventDate)}
                      </p>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-textSecondary mb-4">
                        {event.eventLocation}
                      </p>
                      <div className="flex justify-between text-sm">
                        <span>Tickets: {eventTickets.length}/{event.ticketSupply}</span>
                        <span className="text-accent">
                          {Math.round((eventTickets.length / event.ticketSupply) * 100)}% sold
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}