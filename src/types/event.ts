export interface Event {
  eventId: string
  organizerWalletAddress: string
  eventName: string
  eventDate: string
  eventLocation: string
  ticketSupply: number
  mintedTicketCount: number
  description?: string
  createdAt: string
  updatedAt: string
}

export interface CreateEventData {
  organizerWalletAddress: string
  eventName: string
  eventDate: string
  eventLocation: string
  ticketSupply: number
  mintedTicketCount: number
  description?: string
}