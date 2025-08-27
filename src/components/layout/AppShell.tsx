import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Ticket, QrCode, Plus, Home } from 'lucide-react'

interface AppShellProps {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-border bg-surface shadow-sm">
        <div className="container">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <Ticket className="h-6 w-6 text-primary" />
                <span className="text-xl font-bold text-textPrimary">SolanaTicket Master</span>
              </Link>
              
              <nav className="hidden md:flex items-center space-x-6">
                <Link 
                  to="/" 
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                    location.pathname === '/' ? 'text-primary' : 'text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  <Home className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
                
                <Link 
                  to="/create-event" 
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                    location.pathname === '/create-event' ? 'text-primary' : 'text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  <Plus className="h-4 w-4" />
                  <span>Create Event</span>
                </Link>
                
                <Link 
                  to="/scanner" 
                  className={`flex items-center space-x-1 text-sm font-medium transition-colors ${
                    location.pathname === '/scanner' ? 'text-primary' : 'text-textSecondary hover:text-textPrimary'
                  }`}
                >
                  <QrCode className="h-4 w-4" />
                  <span>Scanner</span>
                </Link>
              </nav>
            </div>
            
            <div className="flex items-center space-x-4">
              <WalletMultiButton className="!bg-primary !text-white hover:!bg-primary/90 !rounded-md !text-sm !font-medium !h-10 !px-4" />
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="border-t border-border bg-surface mt-auto">
        <div className="container">
          <div className="py-6 text-center text-sm text-textSecondary">
            <p>&copy; 2024 SolanaTicket Master. Built on Solana blockchain.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}