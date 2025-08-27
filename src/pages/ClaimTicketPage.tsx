import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Ticket, Download, Wallet } from 'lucide-react'
import { useEvent } from '../hooks/useEvents'
import { useClaimTicket } from '../hooks/useTickets'
import { QRCodeDisplay } from '../components/tickets/QRCodeDisplay'

export function ClaimTicketPage() {
  const { eventId } = useParams<{ eventId: string }>()
  const { connected, publicKey } = useWallet()
  const { data: event, isLoading: eventLoading } = useEvent(eventId!)
  const claimTicketMutation = useClaimTicket()
  const [claimedTicket, setClaimedTicket] = useState<any>(null)

  const handleClaimTicket = async () => {
    if (!connected || !publicKey || !eventId) {
      return
    }

    try {
      const ticket = await claimTicketMutation.mutateAsync({
        eventId,
        walletAddress: publicKey.toString()
      })
      setClaimedTicket(ticket)
    } catch (error) {
      console.error('Failed to claim ticket:', error)
      alert('Failed to claim ticket. Please try again.')
    }
  }

  if (eventLoading) {
    return (
      <div className="container py-8">
        <div className="max-w-2xl mx-auto text-center">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded w-64 mx-auto mb-4"></div>
            <div className="h-4 bg-muted rounded w-96 mx-auto"></div>
          </div>
        </div>
      </div>
    )
  }

  if (!event) {
    return (
      <div className="container py-8">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-2xl font-semibold mb-4">Event Not Found</h1>
          <p className="text-textSecondary">
            The event you're trying to claim tickets for doesn't exist.
          </p>
        </div>
      </div>
    )
  }

  // If ticket already claimed, show success state
  if (claimedTicket) {
    return (
      <div className="container py-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Ticket className="h-8 w-8 text-green-600" />
            </div>
            <h1 className="text-3xl font-semibold mb-2">Ticket Claimed!</h1>
            <p className="text-textSecondary">
              Your ticket has been successfully minted to your wallet
            </p>
          </div>

          <div className="card mb-6">
            <h2 className="text-xl font-semibold mb-4">Your Ticket</h2>
            
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg p-6 mb-4">
              <h3 className="text-lg font-semibold mb-2">{event.eventName}</h3>
              <div className="text-sm text-textSecondary space-y-1">
                <p>Date: {new Date(event.eventDate).toLocaleDateString()}</p>
                <p>Location: {event.eventLocation}</p>
                <p>Ticket ID: {claimedTicket.ticketId}</p>
                <p>Wallet: {claimedTicket.mintedToWallet}</p>
              </div>
            </div>

            <div className="text-center">
              <h4 className="font-medium mb-3">Your Ticket QR Code</h4>
              <div className="inline-block p-4 bg-white rounded-lg shadow-sm">
                <QRCodeDisplay 
                  data={claimedTicket.qrCodeData}
                  size={200}
                />
              </div>
              <p className="text-sm text-textSecondary mt-3">
                Show this QR code at the event entrance
              </p>
            </div>
          </div>

          <div className="card bg-muted">
            <h3 className="font-semibold mb-2">Next Steps</h3>
            <ul className="text-sm text-textSecondary space-y-1">
              <li>• Your ticket NFT is now in your connected wallet</li>
              <li>• Save a screenshot of the QR code as backup</li>
              <li>• Present the QR code at the event for entry</li>
              <li>• Keep your wallet connected for verification</li>
            </ul>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-semibold mb-4">Claim Your Ticket</h1>
          <p className="text-textSecondary">
            Connect your Solana wallet to claim your NFT ticket
          </p>
        </div>

        {/* Event Info */}
        <div className="card mb-6">
          <h2 className="text-xl font-semibold mb-4">{event.eventName}</h2>
          <div className="space-y-2 text-textSecondary">
            <p>📅 {new Date(event.eventDate).toLocaleDateString('en-US', {
              weekday: 'long',
              year: 'numeric',
              month: 'long',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            })}</p>
            <p>📍 {event.eventLocation}</p>
            <p>🎫 {event.mintedTicketCount} / {event.ticketSupply} tickets claimed</p>
          </div>
          
          {event.description && (
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-textSecondary">{event.description}</p>
            </div>
          )}
        </div>

        {/* Wallet Connection / Claim */}
        <div className="card text-center">
          {!connected ? (
            <div>
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wallet className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Connect Your Wallet</h3>
              <p className="text-textSecondary mb-6">
                Connect your Solana wallet to receive your ticket NFT
              </p>
              <WalletMultiButton className="!bg-primary !text-white hover:!bg-primary/90" />
            </div>
          ) : (
            <div>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Download className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Ready to Claim</h3>
              <p className="text-textSecondary mb-6">
                Your wallet is connected. Click below to mint your ticket NFT.
              </p>
              <button
                onClick={handleClaimTicket}
                disabled={claimTicketMutation.isPending}
                className="btn-primary"
              >
                {claimTicketMutation.isPending ? 'Claiming...' : 'Claim Ticket'}
              </button>
              
              {event.mintedTicketCount >= event.ticketSupply && (
                <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-md">
                  <p className="text-sm text-red-700">
                    Sorry, all tickets for this event have been claimed.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="card bg-muted">
          <h3 className="font-semibold mb-2">About NFT Tickets</h3>
          <ul className="text-sm text-textSecondary space-y-1">
            <li>• Each ticket is a unique NFT on the Solana blockchain</li>
            <li>• Tickets are non-transferable and tied to your wallet</li>
            <li>• Present the QR code at the event for verification</li>
            <li>• Keep your wallet secure and accessible</li>
          </ul>
        </div>
      </div>
    </div>
  )
}