import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { Calendar, MapPin, Users, DollarSign } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card'
import { useEventContext } from '../context/EventContext'

export function CreateEvent() {
  const navigate = useNavigate()
  const { publicKey } = useWallet()
  const { createEvent } = useEventContext()
  
  const [formData, setFormData] = useState({
    eventName: '',
    eventDate: '',
    eventLocation: '',
    ticketSupply: '',
    description: '',
    ticketPrice: '',
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!publicKey) return

    setIsSubmitting(true)
    
    try {
      const event = createEvent({
        organizerWalletAddress: publicKey.toString(),
        eventName: formData.eventName,
        eventDate: new Date(formData.eventDate),
        eventLocation: formData.eventLocation,
        ticketSupply: parseInt(formData.ticketSupply),
        description: formData.description,
        ticketPrice: formData.ticketPrice ? parseFloat(formData.ticketPrice) : undefined,
      })
      
      navigate(`/event/${event.eventId}`)
    } catch (error) {
      console.error('Error creating event:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-display mb-2">Create New Event</h1>
        <p className="text-body text-textSecondary">
          Set up your event details and start minting Solana NFT tickets
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Event Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <Input
              label="Event Name"
              name="eventName"
              value={formData.eventName}
              onChange={handleChange}
              placeholder="Enter event name"
              required
              className="w-full"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Event Date & Time"
                name="eventDate"
                type="datetime-local"
                value={formData.eventDate}
                onChange={handleChange}
                required
                className="w-full"
              />
              
              <Input
                label="Ticket Supply"
                name="ticketSupply"
                type="number"
                value={formData.ticketSupply}
                onChange={handleChange}
                placeholder="Number of tickets"
                min="1"
                required
                className="w-full"
              />
            </div>

            <Input
              label="Event Location"
              name="eventLocation"
              value={formData.eventLocation}
              onChange={handleChange}
              placeholder="Event venue or location"
              required
              className="w-full"
            />

            <div>
              <label className="text-sm font-medium text-textPrimary mb-2 block">
                Event Description
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your event..."
                rows={4}
                className="flex w-full rounded-md border border-gray-300 bg-surface px-3 py-2 text-sm placeholder:text-textSecondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              />
            </div>

            <Input
              label="Ticket Price (Optional)"
              name="ticketPrice"
              type="number"
              step="0.01"
              value={formData.ticketPrice}
              onChange={handleChange}
              placeholder="0.00"
              className="w-full"
            />

            <div className="flex gap-4 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/')}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="flex-1"
              >
                {isSubmitting ? 'Creating...' : 'Create Event'}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}