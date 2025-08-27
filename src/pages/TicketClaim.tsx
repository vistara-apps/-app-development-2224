import React, { useState } from 'react'
import { useParams } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Ticket, Download, Check, AlertCircle } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { QRCodeDisplay } from '../components/QRCodeDisplay'
import { useEventContext } from '../context/EventContext'
import { formatDate } from '../lib/utils'

export function TicketClaim() {
  const { claimId } = useParams<{ claimId: string }>()
  const { connected, publicKey } = useWallet()
  const { getClaimData, getEvent, createTicket } = useEventContext()
  const [isClaming, setIsClaiming] = useState(false)
  const [claimedTicket, setClaimedTicket] = useState<any>(null)

  const claimData = claimId ? getClaimData(claimId) : undefined
  const event = claimData ? getEvent(claimData.eventId) : undefined

  if (!claimData || !event) {
    return (
      <div className="max-w-md mx-auto text-center py-12">
        <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
        <h1 className="text-headline mb-4">Invalid Claim Link</h1>
        <p className="text-textSecondary">
          This claim link is either invalid or has expired.
        </p>
      </div>
    )
  }

  if (new Date() > claimData.expiresAt) {
    return (
      <div className="max-w-md mx-auto text-center py-12">
        <AlertCircle className="h-16 w-16 text-orange-500 mx-auto mb-4" />
        <h1 className="text-headline mb-4">Link Expired</h1>
        <p className="text-textSecondary">
          This claim link has expired. Please contact the event organizer.
        </p>
      </div>
    )
  }

  const handleClaimTicket = async () => {
    if (!connected || !publicKey) return

    setIsClaiming(true)
    
    try {
      // Simulate minting process
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const qrCodeData = JSON.stringify({
        ticketId: `ticket_${Date.now()}`,
        eventId: event.eventId,
        walletAddress: publicKey.toString(),
        timestamp: Date.now(),
      })

      const ticket = createTicket({
        eventId: event.eventId,
        mintedToWallet: publicKey.toString(),
        nftMintAddress: `mint_${Date.now()}`,
        qrCodeData,
        isScanned: false,
        ticketType: claimData.ticketType,
      })

      setClaimedTicket(ticket)
    } catch (error) {
      console.error('Error claiming ticket:', error)
    } finally {
      setIsClaiming(false)
    }
  }

  if (claimedTicket) {
    return (
      <div className="max-w-md mx-auto">
        <Card>
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 p-3 bg-green-100 rounded-full w-fit">
              <Check className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-green-600">Ticket Claimed Successfully!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center">
              <h2 className="text-lg font-semibold mb-2">{event.eventName}</h2>
              <p className="text-textSecondary">{formatDate(event.eventDate)}</p>
              <p className="text-textSecondary">{event.eventLocation}</p>
            </div>

            <div className="flex justify-center">
              <QRCodeDisplay 
                data={claimedTicket.qrCodeData}
                size={200}
                className="text-center"
              />
            </div>

            <div className="text-center space-y-2">
              <p className="text-sm text-textSecondary">
                Ticket ID: {claimedTicket.ticketId.slice(0, 16)}...
              </p>
              <p className="text-sm text-textSecondary">
                Your ticket is now in your wallet and ready for scanning at the event.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="max-w-md mx-auto">
      <Card>
        <CardHeader className="text-center">
          <Ticket className="h-12 w-12 text-primary mx-auto mb-4" />
          <CardTitle>Claim Your Ticket</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center">
            <h2 className="text-lg font-semibold mb-2">{event.eventName}</h2>
            <p className="text-textSecondary">{formatDate(event.eventDate)}</p>
            <p className="text-textSecondary">{event.eventLocation}</p>
          </div>

          {event.description && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm">{event.description}</p>
            </div>
          )}

          <div className="text-center">
            <p className="text-sm text-textSecondary mb-4">
              Connect your Solana wallet to claim your NFT ticket
            </p>
            
            {!connected ? (
              <WalletMultiButton className="!bg-primary hover:!bg-blue-700 !rounded-lg w-full" />
            ) : (
              <Button 
                onClick={handleClaimTicket}
                disabled={isClaming}
                className="w-full"
              >
                {isClaming ? 'Minting Ticket...' : 'Claim Ticket'}
              </Button>
            )}
          </div>

          <div className="text-xs text-textSecondary text-center">
            <p>Expires: {formatDate(claimData.expiresAt)}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}