import React, { createContext, useContext, useState, useCallback } from 'react'
import { Event, Ticket, TicketClaimData } from '../types'
import { v4 as uuidv4 } from 'uuid'

interface EventContextType {
  events: Event[]
  tickets: Ticket[]
  claimLinks: TicketClaimData[]
  createEvent: (eventData: Omit<Event, 'eventId' | 'createdAt' | 'updatedAt' | 'mintedTicketCount'>) => Event
  getEvent: (eventId: string) => Event | undefined
  getEventTickets: (eventId: string) => Ticket[]
  createTicket: (ticketData: Omit<Ticket, 'ticketId' | 'createdAt'>) => Ticket
  createClaimLink: (eventId: string, ticketType: string) => TicketClaimData
  getClaimData: (claimId: string) => TicketClaimData | undefined
  markTicketScanned: (ticketId: string) => void
  scanTicket: (qrCodeData: string) => { isValid: boolean; ticket?: Ticket; event?: Event; message: string }
}

const EventContext = createContext<EventContextType | undefined>(undefined)

export function EventProvider({ children }: { children: React.ReactNode }) {
  const [events, setEvents] = useState<Event[]>([])
  const [tickets, setTickets] = useState<Ticket[]>([])
  const [claimLinks, setClaimLinks] = useState<TicketClaimData[]>([])

  const createEvent = useCallback((eventData: Omit<Event, 'eventId' | 'createdAt' | 'updatedAt' | 'mintedTicketCount'>) => {
    const newEvent: Event = {
      ...eventData,
      eventId: uuidv4(),
      mintedTicketCount: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    setEvents(prev => [...prev, newEvent])
    return newEvent
  }, [])

  const getEvent = useCallback((eventId: string) => {
    return events.find(event => event.eventId === eventId)
  }, [events])

  const getEventTickets = useCallback((eventId: string) => {
    return tickets.filter(ticket => ticket.eventId === eventId)
  }, [tickets])

  const createTicket = useCallback((ticketData: Omit<Ticket, 'ticketId' | 'createdAt'>) => {
    const newTicket: Ticket = {
      ...ticketData,
      ticketId: uuidv4(),
      createdAt: new Date(),
    }
    setTickets(prev => [...prev, newTicket])
    
    // Update minted ticket count
    setEvents(prev => prev.map(event => 
      event.eventId === ticketData.eventId 
        ? { ...event, mintedTicketCount: event.mintedTicketCount + 1, updatedAt: new Date() }
        : event
    ))
    
    return newTicket
  }, [])

  const createClaimLink = useCallback((eventId: string, ticketType: string) => {
    const claimData: TicketClaimData = {
      claimId: uuidv4(),
      eventId,
      ticketType,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 24 hours
      isUsed: false,
    }
    setClaimLinks(prev => [...prev, claimData])
    return claimData
  }, [])

  const getClaimData = useCallback((claimId: string) => {
    return claimLinks.find(claim => claim.claimId === claimId)
  }, [claimLinks])

  const markTicketScanned = useCallback((ticketId: string) => {
    setTickets(prev => prev.map(ticket => 
      ticket.ticketId === ticketId 
        ? { ...ticket, isScanned: true, scannedAt: new Date() }
        : ticket
    ))
  }, [])

  const scanTicket = useCallback((qrCodeData: string) => {
    try {
      const data = JSON.parse(qrCodeData)
      const { ticketId, eventId } = data
      
      const ticket = tickets.find(t => t.ticketId === ticketId)
      const event = events.find(e => e.eventId === eventId)
      
      if (!ticket || !event) {
        return { isValid: false, message: 'Invalid ticket' }
      }
      
      if (ticket.isScanned) {
        return { isValid: false, ticket, event, message: 'Ticket already scanned' }
      }
      
      if (new Date() > event.eventDate) {
        return { isValid: false, ticket, event, message: 'Event has ended' }
      }
      
      return { isValid: true, ticket, event, message: 'Valid ticket' }
    } catch {
      return { isValid: false, message: 'Invalid QR code format' }
    }
  }, [tickets, events])

  const value: EventContextType = {
    events,
    tickets,
    claimLinks,
    createEvent,
    getEvent,
    getEventTickets,
    createTicket,
    createClaimLink,
    getClaimData,
    markTicketScanned,
    scanTicket,
  }

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  )
}

export function useEventContext() {
  const context = useContext(EventContext)
  if (!context) {
    throw new Error('useEventContext must be used within an EventProvider')
  }
  return context
}