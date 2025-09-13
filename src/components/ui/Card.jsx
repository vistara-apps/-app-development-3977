import React from 'react'
import { clsx } from 'clsx'

const Card = ({ children, className = '', ...props }) => {
  return (
    <div
      className={clsx(
        'bg-surface rounded-lg shadow-card p-6',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

export default Card