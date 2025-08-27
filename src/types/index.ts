export interface Event {
  eventId: string
  organizerWalletAddress: string
  eventName: string
  eventDate: Date
  eventLocation: string
  ticketSupply: number
  mintedTicketCount: number
  createdAt: Date
  updatedAt: Date
  imageUrl?: string
  description?: string
  ticketPrice?: number
}

export interface Ticket {
  ticketId: string
  eventId: string
  mintedToWallet: string
  nftMintAddress: string
  qrCodeData: string
  isScanned: boolean
  scannedAt?: Date
  createdAt: Date
  ticketType?: string
  holderName?: string
}

export interface TicketClaimData {
  claimId: string
  eventId: string
  ticketType: string
  expiresAt: Date
  isUsed: boolean
}

export interface ScanResult {
  isValid: boolean
  ticket?: Ticket
  event?: Event
  message: string
}