import React from 'react'
import { Navigation } from './Navigation'

interface LayoutProps {
  children: React.ReactNode
}

export function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-bg">
      <Navigation />
      <main className="max-w-screen-xl mx-auto px-5 py-xl">
        {children}
      </main>
    </div>
  )
}