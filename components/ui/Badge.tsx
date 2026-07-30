import React from 'react'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'accent'
  className?: string
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
    accent: 'bg-blue-50 text-blue-700 hover:bg-blue-100'
  }

  return (
    <span className={`inline-block px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 hover:scale-110 ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
