export interface Event {
  eventId: string
  organizerWalletAddress: string
  eventName: string
  eventDate: string
  eventLocation: string
  ticketSupply: number
  mintedTicketCount: number
  createdAt: string
  updatedAt: string
}

export interface Ticket {
  ticketId: string
  eventId: string
  mintedToWallet: string
  nftMintAddress: string
  qrCodeData: string
  isScanned: boolean
  scannedAt?: string
  createdAt: string
}

export interface CreateEventForm {
  eventName: string
  eventDate: string
  eventLocation: string
  ticketSupply: number
  ticketType: string
}