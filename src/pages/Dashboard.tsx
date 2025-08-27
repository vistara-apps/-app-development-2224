import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Plus, Calendar, MapPin, Users } from 'lucide-react'
import { Event } from '../types'
import { mockSupabase } from '../lib/supabase'

export function Dashboard() {
  const { publicKey } = useWallet()
  const [events, setEvents] = useState<Event[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (publicKey) {
      loadEvents()
    }
  }, [publicKey])

  const loadEvents = async () => {
    if (!publicKey) return
    
    setLoading(true)
    try {
      const { data, error } = await mockSupabase.getEvents(publicKey.toString())
      if (error) throw error
      setEvents(data || [])
    } catch (error) {
      console.error('Error loading events:', error)
    } finally {
      setLoading(false)
    }
  }

  if (!publicKey) {
    return (
      <div className="text-center py-12">
        <h1 className="text-5xl font-bold text-textPrimary mb-4">
          Welcome to SolanaTicket Master
        </h1>
        <p className="text-xl text-textSecondary mb-8">
          Mint, distribute, and scan Solana-based tickets with ease
        </p>
        <p className="text-lg text-textSecondary">
          Connect your wallet to get started
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-textPrimary">Your Events</h1>
          <p className="text-textSecondary">Manage your Solana-based ticket events</p>
        </div>
        <Link to="/create-event">
          <Button className="flex items-center space-x-2">
            <Plus className="h-4 w-4" />
            <span>Create Event</span>
          </Button>
        </Link>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <p className="text-textSecondary">Loading events...</p>
        </div>
      ) : events.length === 0 ? (
        <Card className="text-center py-12">
          <h3 className="text-lg font-semibold text-textPrimary mb-2">No events yet</h3>
          <p className="text-textSecondary mb-6">Create your first Solana-based ticket event</p>
          <Link to="/create-event">
            <Button>Create Your First Event</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <Link key={event.eventId} to={`/event/${event.eventId}`}>
              <Card variant="event" className="h-full">
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-textPrimary line-clamp-2">
                    {event.eventName}
                  </h3>
                  
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-textSecondary">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">
                        {new Date(event.eventDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 text-textSecondary">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm line-clamp-1">{event.eventLocation}</span>
                    </div>
                    <div className="flex items-center space-x-2 text-textSecondary">
                      <Users className="h-4 w-4" />
                      <span className="text-sm">
                        {event.mintedTicketCount} / {event.ticketSupply} tickets minted
                      </span>
                    </div>
                  </div>

                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ 
                        width: `${(event.mintedTicketCount / event.ticketSupply) * 100}%` 
                      }}
                    />
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}