import React from 'react'

interface LogoProps {
  className?: string
  showSubtext?: boolean
}

export default function Logo({ className = '', showSubtext = true }: LogoProps) {
  return (
    <div className={`flex flex-col items-center ${className}`}>
      {/* Main text - Villa del Sol */}
      <div className="text-center">
        <h1 className="text-2xl font-serif font-normal text-gray-900 leading-tight">
          <span className="italic">Villa del Sol</span>
        </h1>
        
        {/* Subtext - AGENCY */}
        {showSubtext && (
          <p className="text-xs font-sans font-medium text-gray-600 tracking-widest uppercase mt-1">
            AGENCY
          </p>
        )}
      </div>
    </div>
  )
}

