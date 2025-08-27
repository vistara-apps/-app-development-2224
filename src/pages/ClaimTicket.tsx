import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { QRCodeDisplay } from '../components/QRCodeDisplay'
import { Calendar, MapPin, CheckCircle, Download } from 'lucide-react'
import { Event, Ticket } from '../types'
import { mockSupabase } from '../lib/supabase'
import { mockSolana } from '../lib/solana'

export function ClaimTicket() {
  const { eventId } = useParams<{ eventId: string }>()
  const { publicKey } = useWallet()
  const [event, setEvent] = useState<Event | null>(null)
  const [claimedTicket, setClaimedTicket] = useState<Ticket | null>(null)
  const [claiming, setClaiming] = useState(false)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (eventId) {
      loadEventDetails()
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

  const claimTicket = async () => {
    if (!event || !publicKey) return

    setClaiming(true)
    try {
      // Find an available ticket
      const { data: tickets } = await mockSupabase.getTickets(event.eventId)
      const availableTicket = tickets?.find(ticket => !ticket.mintedToWallet)

      if (!availableTicket) {
        alert('No tickets available for this event')
        return
      }

      // Transfer ticket NFT to user's wallet
      const transferResult = await mockSolana.transferTicketNFT(
        availableTicket.nftMintAddress,
        event.organizerWalletAddress,
        publicKey.toString()
      )

      if (transferResult.success) {
        // Update ticket with new owner
        const updatedTicket = {
          ...availableTicket,
          mintedToWallet: publicKey.toString(),
        }

        setClaimedTicket(updatedTicket)
      }
    } catch (error) {
      console.error('Error claiming ticket:', error)
      alert('Failed to claim ticket. Please try again.')
    } finally {
      setClaiming(false)
    }
  }

  const downloadQRCode = () => {
    if (!claimedTicket) return
    
    // In a real implementation, this would download the QR code as an image
    alert('QR code download functionality would be implemented here')
  }

  if (loading || !event) {
    return (
      <div className="text-center py-8">
        <p className="text-textSecondary">Loading event...</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-semibold text-textPrimary mb-2">Claim Your Ticket</h1>
        <p className="text-textSecondary">Get your Solana-based NFT ticket</p>
      </div>

      <Card>
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold text-textPrimary mb-4">{event.eventName}</h2>
            
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-textSecondary">
                <Calendar className="h-4 w-4" />
                <span>{new Date(event.eventDate).toLocaleString()}</span>
              </div>
              <div className="flex items-center space-x-2 text-textSecondary">
                <MapPin className="h-4 w-4" />
                <span>{event.eventLocation}</span>
              </div>
            </div>
          </div>

          {!publicKey ? (
            <div className="text-center py-8">
              <p className="text-textSecondary mb-4">Connect your Solana wallet to claim your ticket</p>
              <WalletMultiButton className="btn-primary" />
            </div>
          ) : claimedTicket ? (
            <div className="space-y-6">
              <div className="text-center p-6 bg-green-50 border border-green-200 rounded-lg">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-green-800 mb-2">
                  Ticket Claimed Successfully!
                </h3>
                <p className="text-green-700">
                  Your NFT ticket has been transferred to your wallet
                </p>
              </div>

              <div className="text-center">
                <h4 className="text-lg font-semibold text-textPrimary mb-4">Your Ticket QR Code</h4>
                <QRCodeDisplay 
                  value={claimedTicket.qrCodeData} 
                  size={250}
                  className="mb-4"
                />
                <Button variant="outline" onClick={downloadQRCode}>
                  <Download className="h-4 w-4 mr-2" />
                  Download QR Code
                </Button>
              </div>

              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-semibold text-blue-800 mb-2">Important:</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Present this QR code for event entry</li>
                  <li>• The ticket is now in your connected wallet</li>
                  <li>• Each ticket can only be used once</li>
                  <li>• Keep your wallet secure</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <p className="text-textSecondary mb-6">
                Click below to claim your ticket. It will be transferred to your connected wallet.
              </p>
              <Button 
                onClick={claimTicket} 
                disabled={claiming}
                className="w-full"
              >
                {claiming ? 'Claiming...' : 'Claim Ticket'}
              </Button>
            </div>
          )}
        </div>
      </Card>

      {!claimedTicket && (
        <Card className="bg-gray-50">
          <h3 className="text-lg font-semibold text-textPrimary mb-2">How it works:</h3>
          <ol className="space-y-2 text-sm text-textSecondary">
            <li>1. Connect your Solana wallet (Phantom, Solflare, etc.)</li>
            <li>2. Click "Claim Ticket" to receive your NFT ticket</li>
            <li>3. Your ticket will appear in your wallet</li>
            <li>4. Use the QR code for event entry</li>
          </ol>
        </Card>
      )}
    </div>
  )
}