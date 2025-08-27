import { createClient } from '@supabase/supabase-js'

// Note: In a real application, these would be environment variables
const supabaseUrl = 'https://your-project.supabase.co'
const supabaseAnonKey = 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Mock functions for development (replace with actual Supabase calls)
export const mockSupabase = {
  async createEvent(event: any) {
    console.log('Creating event:', event)
    return { data: { ...event, eventId: crypto.randomUUID() }, error: null }
  },

  async getEvents(walletAddress: string) {
    console.log('Getting events for wallet:', walletAddress)
    // Mock data
    return {
      data: [
        {
          eventId: '1',
          organizerWalletAddress: walletAddress,
          eventName: 'Web3 Conference 2024',
          eventDate: '2024-06-15T10:00:00Z',
          eventLocation: 'San Francisco, CA',
          ticketSupply: 500,
          mintedTicketCount: 150,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
        },
        {
          eventId: '2',
          organizerWalletAddress: walletAddress,
          eventName: 'NFT Art Gallery Opening',
          eventDate: '2024-05-20T18:00:00Z',
          eventLocation: 'New York, NY',
          ticketSupply: 100,
          mintedTicketCount: 75,
          createdAt: '2024-01-01T00:00:00Z',
          updatedAt: '2024-01-01T00:00:00Z',
        },
      ],
      error: null,
    }
  },

  async getEvent(eventId: string) {
    console.log('Getting event:', eventId)
    return {
      data: {
        eventId,
        organizerWalletAddress: 'mock-wallet-address',
        eventName: 'Web3 Conference 2024',
        eventDate: '2024-06-15T10:00:00Z',
        eventLocation: 'San Francisco, CA',
        ticketSupply: 500,
        mintedTicketCount: 150,
        createdAt: '2024-01-01T00:00:00Z',
        updatedAt: '2024-01-01T00:00:00Z',
      },
      error: null,
    }
  },

  async createTicket(ticket: any) {
    console.log('Creating ticket:', ticket)
    return { data: { ...ticket, ticketId: crypto.randomUUID() }, error: null }
  },

  async getTickets(eventId: string) {
    console.log('Getting tickets for event:', eventId)
    return {
      data: [
        {
          ticketId: '1',
          eventId,
          mintedToWallet: 'mock-attendee-wallet',
          nftMintAddress: 'mock-nft-mint',
          qrCodeData: JSON.stringify({ ticketId: '1', eventId, timestamp: Date.now() }),
          isScanned: false,
          createdAt: '2024-01-01T00:00:00Z',
        },
      ],
      error: null,
    }
  },
}