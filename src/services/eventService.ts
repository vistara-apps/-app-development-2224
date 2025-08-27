import { Event, CreateEventData } from '../types/event'
import { v4 as uuidv4 } from 'uuid'

// Mock data storage - in real implementation, use Supabase
let mockEvents: Event[] = []

export async function createEvent(eventData: CreateEventData): Promise<Event> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  const newEvent: Event = {
    eventId: uuidv4(),
    ...eventData,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
  
  mockEvents.push(newEvent)
  
  // In real implementation:
  // const { data, error } = await supabase
  //   .from('events')
  //   .insert([newEvent])
  //   .select()
  //   .single()
  
  return newEvent
}

export async function getEvent(eventId: string): Promise<Event | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))
  
  const event = mockEvents.find(e => e.eventId === eventId)
  
  // In real implementation:
  // const { data, error } = await supabase
  //   .from('events')
  //   .select('*')
  //   .eq('eventId', eventId)
  //   .single()
  
  return event || null
}

export async function getEventsByOrganizer(organizerWalletAddress: string): Promise<Event[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500))
  
  const events = mockEvents.filter(e => e.organizerWalletAddress === organizerWalletAddress)
  
  // In real implementation:
  // const { data, error } = await supabase
  //   .from('events')
  //   .select('*')
  //   .eq('organizerWalletAddress', organizerWalletAddress)
  //   .order('createdAt', { ascending: false })
  
  return events
}

export async function updateEventTicketCount(eventId: string, mintedCount: number): Promise<void> {
  const eventIndex = mockEvents.findIndex(e => e.eventId === eventId)
  if (eventIndex >= 0) {
    mockEvents[eventIndex].mintedTicketCount = mintedCount
    mockEvents[eventIndex].updatedAt = new Date().toISOString()
  }
  
  // In real implementation:
  // await supabase
  //   .from('events')
  //   .update({ mintedTicketCount: mintedCount, updatedAt: new Date().toISOString() })
  //   .eq('eventId', eventId)
}