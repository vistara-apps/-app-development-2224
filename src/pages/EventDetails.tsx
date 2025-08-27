import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { QRCodeDisplay } from '../components/QRCodeDisplay'
import { Calendar, MapPin, Users, Share2, Ticket as TicketIcon } from 'lucide-react'
import { Event, Ticket } from '../types'
import { mockSupabase } from '../lib/supabase'
import { mockSolana } from '../lib/solana'

export function EventDetails() {
  const { eventId } = useParams<{ eventId: string }>()
  const { publicKey } = useWallet()
  const [event, setEvent] = useState<Event | null>(null)
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [loading, setLoading] = useState(false)
  const [minting, setMinting] = useState(false)

  useEffect(() => {
    if (eventId) {
      loadEventDetails()
      loadTickets()
    }
  }, [eventId])

  const loadEventDetails = async () => {
    if (!eventId) return
    
    setLoading(true)
    try {
      const { data, error } = await mockSupabase.getEvent(eventId)
      if (error) throw error
      setEvent(data)
    } catch (error) {
      console.error('Error loading event:', error)
    } finally {
      setLoading(false)
    }
  }

  const loadTickets = async () => {
    if (!eventId) return
    
    try {
      const { data, error } = await mockSupabase.getTickets(eventId)
      if (error) throw error
      setTickets(data || [])
    } catch (error) {
      console.error('Error loading tickets:', error)
    }
  }

  const mintTickets = async () => {
    if (!event || !publicKey) return

    setMinting(true)
    try {
      // Create batch of tickets
      const ticketCount = 10 // Mint 10 tickets at a time
      const newTickets = []

      for (let i = 0; i < ticketCount; i++) {
        const result = await mockSolana.mintTicketNFT(event, publicKey.toString())
        
        if (result.success) {
          const qrCodeData = mockSolana.generateQRCodeData(
            crypto.randomUUID(),
            event.eventId
          )

          const ticketData = {
            eventId: event.eventId,
            mintedToWallet: '',
            nftMintAddress: result.nftMintAddress,
            qrCodeData,
            isScanned: false,
            createdAt: new Date().toISOString(),
          }

          const { data } = await mockSupabase.createTicket(ticketData)
          if (data) newTickets.push(data)
        }
      }

      setTickets(prev => [...prev, ...newTickets])
      
      // Update event minted count
      if (event) {
        setEvent(prev => prev ? {
          ...prev,
          mintedTicketCount: prev.mintedTicketCount + newTickets.length
        } : null)
      }
    } catch (error) {
      console.error('Error minting tickets:', error)
    } finally {
      setMinting(false)
    }
  }

  const copyClaimLink = () => {
    const claimLink = `${window.location.origin}/claim/${eventId}`
    navigator.clipboard.writeText(claimLink)
    alert('Claim link copied to clipboard!')
  }

  if (loading || !event) {
    return (
      <div className="text-center py-8">
        <p className="text-textSecondary">Loading event...</p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-textPrimary mb-2">
            {event.eventName}
          </h1>
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-textSecondary">
              <Calendar className="h-4 w-4" />
              <span>{new Date(event.eventDate).toLocaleString()}</span>
            </div>
            <div className="flex items-center space-x-2 text-textSecondary">
              <MapPin className="h-4 w-4" />
              <span>{event.eventLocation}</span>
            </div>
            <div className="flex items-center space-x-2 text-textSecondary">
              <Users className="h-4 w-4" />
              <span>{event.mintedTicketCount} / {event.ticketSupply} tickets minted</span>
            </div>
          </div>
        </div>
        
        <div className="flex space-x-4">
          <Button variant="outline" onClick={copyClaimLink}>
            <Share2 className="h-4 w-4 mr-2" />
            Copy Claim Link
          </Button>
          <Button 
            onClick={mintTickets} 
            disabled={minting || event.mintedTicketCount >= event.ticketSupply}
          >
            <TicketIcon className="h-4 w-4 mr-2" />
            {minting ? 'Minting...' : 'Mint Tickets'}
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <h3 className="text-xl font-semibold text-textPrimary mb-4">Event Statistics</h3>
            
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-primary">{event.ticketSupply}</div>
                <div className="text-sm text-textSecondary">Total Supply</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-accent">{event.mintedTicketCount}</div>
                <div className="text-sm text-textSecondary">Minted</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-2xl font-bold text-textSecondary">
                  {event.ticketSupply - event.mintedTicketCount}
                </div>
                <div className="text-sm text-textSecondary">Remaining</div>
              </div>
            </div>

            <div className="mt-6">
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-primary h-3 rounded-full transition-all duration-300"
                  style={{ 
                    width: `${(event.mintedTicketCount / event.ticketSupply) * 100}%` 
                  }}
                />
              </div>
              <p className="text-sm text-textSecondary mt-2">
                {Math.round((event.mintedTicketCount / event.ticketSupply) * 100)}% tickets minted
              </p>
            </div>
          </Card>
        </div>

        <div>
          <Card>
            <h3 className="text-xl font-semibold text-textPrimary mb-4">Claim Link QR Code</h3>
            <QRCodeDisplay 
              value={`${window.location.origin}/claim/${eventId}`}
              size={200}
              className="mb-4"
            />
            <p className="text-sm text-textSecondary text-center">
              Share this QR code for attendees to claim tickets
            </p>
          </Card>
        </div>
      </div>

      {tickets.length > 0 && (
        <Card>
          <h3 className="text-xl font-semibold text-textPrimary mb-4">
            Minted Tickets ({tickets.length})
          </h3>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {tickets.slice(0, 6).map((ticket) => (
              <div 
                key={ticket.ticketId} 
                className="p-4 border rounded-lg bg-gray-50"
              >
                <div className="text-sm font-medium text-textPrimary mb-2">
                  Ticket #{ticket.ticketId.slice(0, 8)}...
                </div>
                <div className="text-xs text-textSecondary space-y-1">
                  <div>NFT: {ticket.nftMintAddress.slice(0, 12)}...</div>
                  <div>Status: {ticket.isScanned ? 'Scanned' : 'Available'}</div>
                </div>
              </div>
            ))}
          </div>
          {tickets.length > 6 && (
            <p className="text-sm text-textSecondary mt-4">
              And {tickets.length - 6} more tickets...
            </p>
          )}
        </Card>
      )}
    </div>
  )
}