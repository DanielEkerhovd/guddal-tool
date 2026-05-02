import type { HTMLAttributes, ReactNode } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  hoverable?: boolean
}

export function Card({ children, hoverable = false, className = '', ...props }: CardProps) {
  return (
    <div
      className={`bg-bg-surface border border-border rounded-xl p-6 ${hoverable ? 'hover:bg-bg-surface-hover hover:border-accent/30 transition-colors duration-150 cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
