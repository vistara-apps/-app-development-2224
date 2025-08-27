import React from 'react'
import { Link } from 'react-router-dom'
import { useWallet } from '@solana/wallet-adapter-react'
import { Plus, Ticket, QrCode, Users, Shield, Zap } from 'lucide-react'
import { EventsList } from '../components/events/EventsList'

export function HomePage() {
  const { connected } = useWallet()

  return (
    <div className="container py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-textPrimary mb-4">
          Secure Ticketing on Solana
        </h1>
        <p className="text-xl text-textSecondary mb-8 max-w-2xl mx-auto">
          Create, distribute, and verify NFT tickets with blockchain security. 
          Perfect for events of any size.
        </p>
        
        {connected ? (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/create-event" className="btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Create Event
            </Link>
            <Link to="/scanner" className="btn-outline">
              <QrCode className="h-4 w-4 mr-2" />
              Open Scanner
            </Link>
          </div>
        ) : (
          <div className="bg-muted rounded-lg p-6 max-w-md mx-auto">
            <p className="text-textSecondary mb-4">
              Connect your Solana wallet to get started
            </p>
            <p className="text-sm text-textSecondary">
              Use Phantom, Solflare, or any compatible Solana wallet
            </p>
          </div>
        )}
      </div>

      {/* Features Grid */}
      <div className="grid md:grid-cols-3 gap-8 mb-12">
        <div className="card text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Shield className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Blockchain Security</h3>
          <p className="text-textSecondary">
            Every ticket is an NFT on Solana, ensuring authenticity and preventing fraud
          </p>
        </div>
        
        <div className="card text-center">
          <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Zap className="h-6 w-6 text-accent" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Lightning Fast</h3>
          <p className="text-textSecondary">
            Instant ticket minting and verification powered by Solana's speed
          </p>
        </div>
        
        <div className="card text-center">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
            <Users className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Easy Integration</h3>
          <p className="text-textSecondary">
            Simple wallet integration for seamless ticket distribution
          </p>
        </div>
      </div>

      {/* Events Section */}
      {connected && (
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-semibold">Your Events</h2>
            <Link to="/create-event" className="btn-primary">
              <Plus className="h-4 w-4 mr-2" />
              Create Event
            </Link>
          </div>
          <EventsList />
        </div>
      )}
    </div>
  )
}