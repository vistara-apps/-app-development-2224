import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getTicketsByEvent, claimTicket, verifyTicket } from '../services/ticketService'

export function useTickets(eventId: string) {
  return useQuery({
    queryKey: ['tickets', eventId],
    queryFn: () => getTicketsByEvent(eventId),
    enabled: !!eventId,
  })
}

export function useClaimTicket() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: claimTicket,
    onSuccess: (ticket) => {
      // Invalidate tickets list for the event
      queryClient.invalidateQueries({ queryKey: ['tickets', ticket.eventId] })
      // Invalidate event data to update minted count
      queryClient.invalidateQueries({ queryKey: ['event', ticket.eventId] })
    },
  })
}

export function useVerifyTicket() {
  return useMutation({
    mutationFn: verifyTicket,
  })
}