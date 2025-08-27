import React from 'react'
import { Calendar, User, CheckCircle, Clock } from 'lucide-react'
import { useTickets } from '../../hooks/useTickets'
import { QRCodeDisplay } from './QRCodeDisplay'

interface TicketsListProps {
  eventId: string
}

export function TicketsList({ eventId }: TicketsListProps) {
  const { data: tickets, isLoading, error } = useTickets(eventId)

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="animate-pulse border border-border rounded-md p-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-muted rounded"></div>
              <div className="flex-1">
                <div className="h-4 bg-muted rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-muted rounded w-1/2"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <div className="text-center py-4">
        <p className="text-textSecondary">Failed to load tickets</p>
      </div>
    )
  }

  if (!tickets || tickets.length === 0) {
    return (
      <div className="text-center py-8">
        <Clock className="h-8 w-8 text-textSecondary mx-auto mb-2" />
        <p className="text-textSecondary">No tickets minted yet</p>
        <p className="text-sm text-textSecondary">
          Tickets will appear here once attendees claim them
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {tickets.map((ticket) => (
        <div key={ticket.ticketId} className="border border-border rounded-md p-4">
          <div className="flex items-start space-x-4">
            {/* QR Code */}
            <div className="flex-shrink-0">
              <QRCodeDisplay 
                data={ticket.qrCodeData}
                size={80}
              />
            </div>

            {/* Ticket Info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2 mb-2">
                <h4 className="font-medium text-sm">
                  Ticket #{ticket.ticketId.substring(0, 8)}...
                </h4>
                {ticket.isScanned ? (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Scanned
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                    <Clock className="h-3 w-3 mr-1" />
                    Pending
                  </span>
                )}
              </div>

              <div className="space-y-1 text-sm text-textSecondary">
                <div className="flex items-center">
                  <User className="h-3 w-3 mr-1" />
                  <span className="truncate">
                    {ticket.mintedToWallet}
                  </span>
                </div>
                
                <div className="flex items-center">
                  <Calendar className="h-3 w-3 mr-1" />
                  <span>
                    Minted: {new Date(ticket.createdAt).toLocaleDateString()}
                  </span>
                </div>

                {ticket.isScanned && ticket.scannedAt && (
                  <div className="flex items-center text-green-600">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    <span>
                      Scanned: {new Date(ticket.scannedAt).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}