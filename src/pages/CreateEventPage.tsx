import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react'
import { useCreateEvent } from '../hooks/useEvents'

export function CreateEventPage() {
  const navigate = useNavigate()
  const { connected, publicKey } = useWallet()
  const createEventMutation = useCreateEvent()
  
  const [formData, setFormData] = useState({
    eventName: '',
    eventDate: '',
    eventLocation: '',
    ticketSupply: '',
    ticketPrice: '0.00',
    description: ''
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!connected || !publicKey) {
      alert('Please connect your wallet first')
      return
    }

    try {
      const eventData = {
        ...formData,
        organizerWalletAddress: publicKey.toString(),
        ticketSupply: parseInt(formData.ticketSupply),
        mintedTicketCount: 0
      }
      
      const event = await createEventMutation.mutateAsync(eventData)
      navigate(`/event/${event.eventId}`)
    } catch (error) {
      console.error('Failed to create event:', error)
      alert('Failed to create event. Please try again.')
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  if (!connected) {
    return (
      <div className="container py-8">
        <div className="max-w-md mx-auto text-center">
          <h1 className="text-3xl font-semibold mb-4">Connect Wallet</h1>
          <p className="text-textSecondary mb-6">
            Please connect your Solana wallet to create events
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="container py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-semibold mb-6">Create New Event</h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Event Details</h2>
            
            <div className="space-y-4">
              <div>
                <label htmlFor="eventName" className="block text-sm font-medium mb-2">
                  Event Name *
                </label>
                <input
                  type="text"
                  id="eventName"
                  name="eventName"
                  value={formData.eventName}
                  onChange={handleChange}
                  required
                  className="input w-full"
                  placeholder="Enter event name"
                />
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="eventDate" className="block text-sm font-medium mb-2">
                    <Calendar className="inline h-4 w-4 mr-1" />
                    Event Date *
                  </label>
                  <input
                    type="datetime-local"
                    id="eventDate"
                    name="eventDate"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                    className="input w-full"
                  />
                </div>
                
                <div>
                  <label htmlFor="ticketSupply" className="block text-sm font-medium mb-2">
                    <Users className="inline h-4 w-4 mr-1" />
                    Ticket Supply *
                  </label>
                  <input
                    type="number"
                    id="ticketSupply"
                    name="ticketSupply"
                    value={formData.ticketSupply}
                    onChange={handleChange}
                    required
                    min="1"
                    className="input w-full"
                    placeholder="100"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="eventLocation" className="block text-sm font-medium mb-2">
                  <MapPin className="inline h-4 w-4 mr-1" />
                  Location *
                </label>
                <input
                  type="text"
                  id="eventLocation"
                  name="eventLocation"
                  value={formData.eventLocation}
                  onChange={handleChange}
                  required
                  className="input w-full"
                  placeholder="Enter venue or online link"
                />
              </div>
              
              <div>
                <label htmlFor="description" className="block text-sm font-medium mb-2">
                  Description
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={3}
                  className="input w-full resize-none"
                  placeholder="Tell attendees about your event..."
                />
              </div>
            </div>
          </div>
          
          <div className="card">
            <h2 className="text-xl font-semibold mb-4">Pricing</h2>
            
            <div>
              <label htmlFor="ticketPrice" className="block text-sm font-medium mb-2">
                <DollarSign className="inline h-4 w-4 mr-1" />
                Ticket Price (SOL)
              </label>
              <input
                type="number"
                id="ticketPrice"
                name="ticketPrice"
                value={formData.ticketPrice}
                onChange={handleChange}
                step="0.01"
                min="0"
                className="input w-full"
                placeholder="0.00"
              />
              <p className="text-sm text-textSecondary mt-1">
                Set to 0 for free events
              </p>
            </div>
          </div>
          
          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => navigate('/')}
              className="btn-outline flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={createEventMutation.isPending}
              className="btn-primary flex-1"
            >
              {createEventMutation.isPending ? 'Creating...' : 'Create Event'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}