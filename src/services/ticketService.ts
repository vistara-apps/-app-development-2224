import { Ticket, ClaimTicketData } from '../types/ticket'
import { updateEventTicketCount } from './eventService'
import { v4 as uuidv4 } from 'uuid'

// Mock data storage - in real implementation, use Supabase
let mockTickets: Ticket[] = []

export async function claimTicket(claimData: ClaimTicketData): Promise<Ticket> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  // Check if user already has a ticket for this event
  const existingTicket = mockTickets.find(
    t => t.eventId === claimData.eventId && t.mintedToWallet === claimData.walletAddress
  )
  
  if (existingTicket) {
    throw new Error('You already have a ticket for this event')
  }
  
  // Generate QR code data (in real implementation, this would be cryptographically secure)
  const qrCodeData = `${claimData.eventId}-${claimData.walletAddress}-${Date.now()}`
  
  const newTicket: Ticket = {
    ticketId: uuidv4(),
    eventId: claimData.eventId,
    mintedToWallet: claimData.walletAddress,
    nftMintAddress: `mint_${uuidv4()}`, // Mock NFT mint address
    qrCodeData,
    isScanned: false,
    scannedAt: null,
    createdAt: new Date().toISOString(),
  }
  
  mockTickets.push(newTicket)
  
  // Update event ticket count
  const currentCount = mockTickets.filter(t => t.eventId === claimData.eventId).length
  await updateEventTicketCount(claimData.eventId, currentCount)
  
  // In real implementation:
  // 1. Mint NFT on Solana using Metaplex
  // 2. Store ticket data in Supabase
  // 3. Generate cryptographically secure QR code
  
  return newTicket
}

export async function getTicketsByEvent(eventId: string): Promise<Ticket[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))
  
  const tickets = mockTickets.filter(t => t.eventId === eventId)
  
  // In real implementation:
  // const { data, error } = await supabase
  //   .from('tickets')
  //   .select('*')
  //   .eq('eventId', eventId)
  //   .order('createdAt', { ascending: false })
  
  return tickets
}

export async function verifyTicket(ticketId: string): Promise<Ticket> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  const ticket = mockTickets.find(t => 
    t.ticketId === ticketId || t.qrCodeData.includes(ticketId)
  )
  
  if (!ticket) {
    throw new Error('Ticket not found')
  }
  
  if (ticket.isScanned) {
    throw new Error('Ticket already used')
  }
  
  // Mark ticket as scanned
  ticket.isScanned = true
  ticket.scannedAt = new Date().toISOString()
  
  // In real implementation:
  // 1. Verify NFT ownership on Solana
  // 2. Check QR code cryptographic signature
  // 3. Update ticket status in Supabase
  // 4. Potentially update on-chain data
  
  return ticket
}

export async function getTicketByWallet(walletAddress: string, eventId?: string): Promise<Ticket[]> {
  const tickets = mockTickets.filter(t => {
    if (eventId) {
      return t.mintedToWallet === walletAddress && t.eventId === eventId
    }
    return t.mintedToWallet === walletAddress
  })
  
  return tickets
}