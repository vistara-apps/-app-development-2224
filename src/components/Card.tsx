import React, { ReactNode } from 'react'

interface CardProps {
  children: ReactNode
  className?: string
  variant?: 'default' | 'event'
}

export function Card({ children, className = '', variant = 'default' }: CardProps) {
  const variantClasses = {
    default: 'p-6',
    event: 'p-6 hover:shadow-lg transition-shadow cursor-pointer',
  }

  return (
    <div className={`card ${variantClasses[variant]} ${className}`}>
      {children}
    </div>
  )
}