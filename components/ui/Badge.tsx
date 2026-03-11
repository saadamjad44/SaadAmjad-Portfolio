import React from 'react'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'accent'
  className?: string
}

export default function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  const variants = {
    default: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
    accent: 'bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-700 hover:from-indigo-200 hover:to-purple-200'
  }

  return (
    <span className={`inline-block px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-300 hover:scale-110 ${variants[variant]} ${className}`}>
      {children}
    </span>
  )
}
