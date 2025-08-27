import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Calendar, MapPin, Users, Share2, QrCode, Copy, Check } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { QRCodeDisplay } from '../components/QRCodeDisplay'
import { useEventContext } from '../context/EventContext'
import { formatDate, generateClaimId } from '../lib/utils'

export function EventDetails() {
  const { eventId } = useParams<{ eventId: string }>()
  const { getEvent, getEventTickets, createClaimLink } = useEventContext()
  const [claimLinks, setClaimLinks] = useState<string[]>([])
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null)

  const event = eventId ? getEvent(eventId) : undefined
  const tickets = eventId ? getEventTickets(eventId) : []

  if (!event) {
    return (
      <div className="text-center py-12">
        <h1 className="text-headline mb-4">Event Not Found</h1>
        <p className="text-textSecondary mb-6">The event you're looking for doesn't exist.</p>
        <Link to="/">
          <Button>Back to Dashboard</Button>
        </Link>
      </div>
    )
  }

  const handleGenerateClaimLink = () => {
    const claimData = createClaimLink(event.eventId, 'General Admission')
    const claimUrl = `${window.location.origin}/claim/${claimData.claimId}`
    setClaimLinks(prev => [...prev, claimUrl])
  }

  const handleCopyLink = async (link: string, index: number) => {
    try {
      await navigator.clipboard.writeText(link)
      setCopiedIndex(index)
      setTimeout(() => setCopiedIndex(null), 2000)
    } catch (error) {
      console.error('Failed to copy link:', error)
    }
  }

  const scannedTickets = tickets.filter(t => t.isScanned).length
  const progressPercentage = (tickets.length / event.ticketSupply) * 100

  return (
    <div className="space-y-8">
      {/* Event Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-display mb-2">{event.eventName}</h1>
          <div className="flex items-center gap-6 text-textSecondary">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>{formatDate(event.eventDate)}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{event.eventLocation}</span>
            </div>
          </div>
          {event.description && (
            <p className="text-body text-textSecondary mt-4">{event.description}</p>
          )}
        </div>
        <div className="flex gap-3">
          <Button onClick={handleGenerateClaimLink} className="flex items-center gap-2">
            <Share2 className="h-4 w-4" />
            Generate Claim Link
          </Button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Supply</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{event.ticketSupply}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Tickets Minted</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{tickets.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Tickets Scanned</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{scannedTickets}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {tickets.length > 0 ? Math.round((scannedTickets / tickets.length) * 100) : 0}%
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Progress Bar */}
      <Card>
        <CardContent className="p-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium">Ticket Sales Progress</span>
            <span className="text-sm text-textSecondary">
              {tickets.length} / {event.ticketSupply} sold
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progressPercentage, 100)}%` }}
            />
          </div>
        </CardContent>
      </Card>

      {/* Claim Links */}
      {claimLinks.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Generated Claim Links</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {claimLinks.map((link, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1 font-mono text-sm break-all">
                    {link}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopyLink(link, index)}
                    className="flex items-center gap-2"
                  >
                    {copiedIndex === index ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    {copiedIndex === index ? 'Copied!' : 'Copy'}
                  </Button>
                </div>
              ))}
            </div>
            <p className="text-sm text-textSecondary mt-4">
              Share these links with attendees so they can claim their tickets.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Recent Tickets */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          {tickets.length === 0 ? (
            <div className="text-center py-8">
              <QrCode className="h-12 w-12 text-textSecondary mx-auto mb-4" />
              <p className="text-textSecondary">No tickets minted yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {tickets.slice(-5).reverse().map((ticket) => (
                <div key={ticket.ticketId} className="flex items-center justify-between p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Ticket #{ticket.ticketId.slice(0, 8)}</p>
                    <p className="text-sm text-textSecondary">
                      Minted to: {ticket.mintedToWallet.slice(0, 8)}...{ticket.mintedToWallet.slice(-8)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-medium ${ticket.isScanned ? 'text-green-600' : 'text-orange-600'}`}>
                      {ticket.isScanned ? 'Scanned' : 'Active'}
                    </p>
                    {ticket.scannedAt && (
                      <p className="text-xs text-textSecondary">
                        {formatDate(ticket.scannedAt)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}