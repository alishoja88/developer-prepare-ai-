'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Braces, Sun, Moon } from 'lucide-react'
import { cn } from '@/lib/utils'

export default function Navbar() {
  const [isDark, setIsDark] = useState(true)

  const scrollToSetup = () => {
    document.getElementById('setup-card')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-base border-b border-border px-12 py-5 flex items-center justify-between">
      <div className="flex items-center gap-1">
        <Braces className="w-5 h-5 text-white" />
        <span className="font-bold text-white text-lg ml-1">DevPrep</span>
        <span className="bg-primary/20 text-primary text-xs px-2 py-0.5 rounded-full ml-2 font-medium">
          AI
        </span>
      </div>

      <div className="flex items-center gap-4">
        <Link
          href="/history"
          className="text-text-secondary hover:text-white transition-colors text-sm"
        >
          History
        </Link>

        <button
          onClick={() => setIsDark((prev) => !prev)}
          className={cn(
            'w-9 h-9 flex items-center justify-center rounded-lg',
            'bg-bg-card border border-border',
            'text-text-secondary hover:text-white transition-colors'
          )}
          aria-label="Toggle theme"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        <button
          onClick={scrollToSetup}
          className={cn(
            'bg-primary text-white px-4 py-2 rounded-full',
            'text-sm font-medium hover:bg-primary-hover transition-colors'
          )}
        >
          Start Practice
        </button>
      </div>
    </nav>
  )
}
