import React from 'react'
import { Link } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { Calendar, MapPin, Users, ExternalLink } from 'lucide-react'
import { useEvents } from '../../hooks/useEvents'

export function EventsList() {
  const { publicKey } = useWallet()
  const { data: events, isLoading, error } = useEvents(publicKey?.toString())

  if (isLoading) {
    return (
      <div className="space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="card animate-pulse">
            <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-muted rounded w-1/2 mb-4"></div>
            <div className="flex space-x-4">
              <div className="h-4 bg-muted rounded w-24"></div>
              <div className="h-4 bg-muted rounded w-32"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="card text-center">
        <p className="text-textSecondary">Failed to load events</p>
      </div>
    )
  }

  if (!events || events.length === 0) {
    return (
      <div className="card text-center">
        <h3 className="text-lg font-semibold mb-2">No Events Yet</h3>
        <p className="text-textSecondary mb-4">
          Create your first event to get started with Solana ticketing
        </p>
        <Link to="/create-event" className="btn-primary">
          Create Event
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {events.map((event) => (
        <div key={event.eventId} className="card hover:shadow-lg transition-shadow">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">{event.eventName}</h3>
              
              <div className="flex flex-wrap items-center gap-4 text-sm text-textSecondary mb-3">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1" />
                  {new Date(event.eventDate).toLocaleDateString()}
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1" />
                  {event.eventLocation}
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {event.mintedTicketCount} / {event.ticketSupply}
                </div>
              </div>

              {event.description && (
                <p className="text-textSecondary text-sm line-clamp-2 mb-3">
                  {event.description}
                </p>
              )}

              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  new Date(event.eventDate) > new Date()
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {new Date(event.eventDate) > new Date() ? 'Upcoming' : 'Past'}
                </span>
                
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  event.mintedTicketCount < event.ticketSupply
                    ? 'bg-blue-100 text-blue-800'
                    : 'bg-purple-100 text-purple-800'
                }`}>
                  {event.mintedTicketCount < event.ticketSupply ? 'Available' : 'Sold Out'}
                </span>
              </div>
            </div>

            <div className="flex flex-col space-y-2 ml-4">
              <Link
                to={`/event/${event.eventId}`}
                className="btn-outline text-sm"
              >
                <ExternalLink className="h-3 w-3 mr-1" />
                View
              </Link>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}