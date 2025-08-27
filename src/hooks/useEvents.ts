import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { createEvent, getEvent, getEventsByOrganizer } from '../services/eventService'
import { Event } from '../types/event'

export function useEvents(organizerWalletAddress?: string) {
  return useQuery({
    queryKey: ['events', organizerWalletAddress],
    queryFn: () => organizerWalletAddress ? getEventsByOrganizer(organizerWalletAddress) : Promise.resolve([]),
    enabled: !!organizerWalletAddress,
  })
}

export function useEvent(eventId: string) {
  return useQuery({
    queryKey: ['event', eventId],
    queryFn: () => getEvent(eventId),
    enabled: !!eventId,
  })
}

export function useCreateEvent() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: createEvent,
    onSuccess: (newEvent) => {
      // Invalidate and refetch events list
      queryClient.invalidateQueries({ queryKey: ['events'] })
      // Add the new event to the cache
      queryClient.setQueryData(['event', newEvent.eventId], newEvent)
    },
  })
}