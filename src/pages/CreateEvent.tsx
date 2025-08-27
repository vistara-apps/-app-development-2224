import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { Card } from '../components/Card'
import { Button } from '../components/Button'
import { Input } from '../components/Input'
import { Calendar, MapPin, Users, Type } from 'lucide-react'
import { CreateEventForm } from '../types'
import { mockSupabase } from '../lib/supabase'

export function CreateEvent() {
  const { publicKey } = useWallet()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<CreateEventForm>({
    eventName: '',
    eventDate: '',
    eventLocation: '',
    ticketSupply: 100,
    ticketType: 'General Admission',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!publicKey) return

    setLoading(true)
    try {
      const eventData = {
        ...form,
        organizerWalletAddress: publicKey.toString(),
        mintedTicketCount: 0,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }

      const { data, error } = await mockSupabase.createEvent(eventData)
      if (error) throw error

      navigate(`/event/${data.eventId}`)
    } catch (error) {
      console.error('Error creating event:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field: keyof CreateEventForm, value: string | number) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  if (!publicKey) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-semibold text-textPrimary mb-4">Create Event</h1>
        <p className="text-textSecondary">Connect your wallet to create an event</p>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-semibold text-textPrimary mb-2">Create New Event</h1>
        <p className="text-textSecondary">Set up your Solana-based ticket event</p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Event Name"
            type="text"
            placeholder="Enter event name"
            value={form.eventName}
            onChange={(e) => handleChange('eventName', e.target.value)}
            icon={<Type className="h-4 w-4" />}
            required
          />

          <Input
            label="Event Date & Time"
            type="datetime-local"
            value={form.eventDate}
            onChange={(e) => handleChange('eventDate', e.target.value)}
            icon={<Calendar className="h-4 w-4" />}
            required
          />

          <Input
            label="Event Location"
            type="text"
            placeholder="Enter event location"
            value={form.eventLocation}
            onChange={(e) => handleChange('eventLocation', e.target.value)}
            icon={<MapPin className="h-4 w-4" />}
            required
          />

          <Input
            label="Ticket Supply"
            type="number"
            min="1"
            value={form.ticketSupply}
            onChange={(e) => handleChange('ticketSupply', parseInt(e.target.value))}
            icon={<Users className="h-4 w-4" />}
            required
          />

          <div className="space-y-2">
            <label className="text-sm font-medium text-textPrimary">
              Ticket Type
            </label>
            <select
              value={form.ticketType}
              onChange={(e) => handleChange('ticketType', e.target.value)}
              className="input"
              required
            >
              <option value="General Admission">General Admission</option>
              <option value="VIP">VIP</option>
              <option value="Early Bird">Early Bird</option>
              <option value="Student">Student</option>
            </select>
          </div>

          <div className="flex space-x-4">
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
              disabled={loading}
              className="flex-1"
            >
              {loading ? 'Creating...' : 'Create Event'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}