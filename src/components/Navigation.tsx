import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import { Ticket, Plus, Scan, Home } from 'lucide-react'
import { cn } from '../lib/utils'

export function Navigation() {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/create-event', label: 'Create Event', icon: Plus },
    { path: '/scanner', label: 'Scanner', icon: Scan },
  ]

  return (
    <nav className="bg-surface shadow-card border-b border-gray-200">
      <div className="max-w-screen-xl mx-auto px-5">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-8">
            <Link to="/" className="flex items-center space-x-2">
              <Ticket className="h-8 w-8 text-primary" />
              <span className="text-headline font-semibold text-textPrimary">
                SolanaTicket Master
              </span>
            </Link>
            
            <div className="hidden md:flex space-x-6">
              {navItems.map(({ path, label, icon: Icon }) => (
                <Link
                  key={path}
                  to={path}
                  className={cn(
                    "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    location.pathname === path
                      ? "bg-primary text-white"
                      : "text-textSecondary hover:text-textPrimary hover:bg-gray-100"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  <span>{label}</span>
                </Link>
              ))}
            </div>
          </div>

          <WalletMultiButton className="!bg-primary hover:!bg-blue-700 !rounded-lg" />
        </div>
      </div>
    </nav>
  )
}