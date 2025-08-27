export interface Ticket {
  ticketId: string
  eventId: string
  mintedToWallet: string
  nftMintAddress: string
  qrCodeData: string
  isScanned: boolean
  scannedAt: string | null
  createdAt: string
}

export interface ClaimTicketData {
  eventId: string
  walletAddress: string
}