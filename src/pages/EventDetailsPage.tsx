import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, MapPin, Users, Share2, QrCode } from 'lucide-react'
import { useEvent } from '../hooks/useEvents'
import { QRCodeDisplay } from '../components/tickets/QRCodeDisplay'
import { TicketsList } from '../components/tickets/TicketsList'

export function EventDetailsPage() {
  const { eventId } = useParams<{ eventId: string }>()
  const { data: event, isLoading, error } = useEvent(eventId!)

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/claim/${eventId}`
    navigator.clipboard.writeText(shareUrl)
    alert('Claim link copied to clipboard!')
  }

  if (isLoading) {
    return (
      <div className="container py-8">
        <div className="text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-muted rounded w-96 mx-auto"></div>
          </div>
        </div>
      </div>
    )
  }

  if (error || !event) {
    return (
      <div className="container py-8">
        <div className="text-center">
          <h1 className="text-2xl font-semibold mb-4">Event Not Found</h1>
          <p className="text-textSecondary mb-6">
            The event you're looking for doesn't exist or has been removed.
          </p>
          <Link to="/" className="btn-primary">
            Back to Dashboard
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">{event.eventName}</h1>
          <div className="flex flex-wrap items-center gap-4 text-textSecondary">
            <div className="flex items-center">
              <Calendar className="h-4 w-4 mr-1" />
              {new Date(event.eventDate).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
              })}
            </div>
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {event.eventLocation}
            </div>
            <div className="flex items-center">
              <Users className="h-4 w-4 mr-1" />
              {event.mintedTicketCount} / {event.ticketSupply} tickets minted
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Event Info */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Event Information</h2>
              {event.description ? (
                <p className="text-textSecondary leading-relaxed">{event.description}</p>
              ) : (
                <p className="text-textSecondary italic">No description provided</p>
              )}
            </div>

            {/* Tickets List */}
            <div className="card">
              <h2 className="text-xl font-semibold mb-4">Minted Tickets</h2>
              <TicketsList eventId={event.eventId} />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Share Event */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Share Event</h3>
              <button
                onClick={handleShare}
                className="btn-primary w-full mb-3"
              >
                <Share2 className="h-4 w-4 mr-2" />
                Copy Claim Link
              </button>
              <p className="text-sm text-textSecondary">
                Share this link with attendees so they can claim their tickets
              </p>
            </div>

            {/* QR Code for Event */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Event QR Code</h3>
              <QRCodeDisplay 
                data={`${window.location.origin}/claim/${eventId}`}
                size={200}
              />
              <p className="text-sm text-textSecondary mt-2">
                Attendees can scan this QR code to claim tickets
              </p>
            </div>

            {/* Quick Actions */}
            <div className="card">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Link to="/scanner" className="btn-outline w-full">
                  <QrCode className="h-4 w-4 mr-2" />
                  Open Scanner
                </Link>
                <Link to="/create-event" className="btn-secondary w-full">
                  Create Another Event
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}