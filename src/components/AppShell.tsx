import React, { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Ticket, QrCode, Plus, Home } from 'lucide-react'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const location = useLocation()

  const navItems = [
    { path: '/', icon: Home, label: 'Dashboard' },
    { path: '/create-event', icon: Plus, label: 'Create Event' },
    { path: '/scan', icon: QrCode, label: 'Scan Tickets' },
  ]

  return (
    <div className="min-h-screen bg-bg">
      <header className="bg-surface border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-screen-xl mx-auto px-5">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="flex items-center space-x-2">
                <Ticket className="h-8 w-8 text-primary" />
                <span className="text-xl font-bold text-textPrimary">SolanaTicket Master</span>
              </Link>
              
              <nav className="hidden md:flex space-x-6">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      location.pathname === item.path
                        ? 'bg-primary text-white'
                        : 'text-textSecondary hover:text-textPrimary hover:bg-gray-100'
                    }`}
                  >
                    <item.icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </Link>
                ))}
              </nav>
            </div>
            
            <WalletMultiButton className="btn-primary" />
          </div>
        </div>
      </header>

      <main className="max-w-screen-xl mx-auto px-5 py-8">
        {children}
      </main>
    </div>
  )
}