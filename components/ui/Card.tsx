import React from 'react'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-white rounded-2xl shadow-lg border border-slate-200 p-6 ${
        hover
          ? 'transition-all duration-500 hover:scale-105 hover:shadow-2xl hover:border-indigo-300 hover:-translate-y-2 group'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}
