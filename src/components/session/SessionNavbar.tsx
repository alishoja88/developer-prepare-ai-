'use client'

import { Braces } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SessionNavbarProps {
  currentIndex: number
  totalQuestions: number
  timeElapsed: number
  onEndSession: () => void
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

export default function SessionNavbar({
  currentIndex,
  totalQuestions,
  timeElapsed,
  onEndSession,
}: SessionNavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-base border-b border-border px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-1">
        <Braces className="w-5 h-5 text-white" />
        <span className="font-bold text-white text-lg ml-1">DevPrep</span>
      </div>

      <div className="flex flex-col items-center gap-1">
        <div className="flex items-center gap-1.5">
          {Array.from({ length: totalQuestions }).map((_, i) => (
            <span
              key={i}
              className={cn(
                'w-2.5 h-2.5 rounded-full transition-all',
                i < currentIndex
                  ? 'bg-primary'
                  : i === currentIndex
                    ? 'border-2 border-primary bg-transparent'
                    : 'bg-border'
              )}
            />
          ))}
        </div>
        <span className="text-xs text-text-secondary">
          Question {currentIndex + 1} of {totalQuestions}
        </span>
      </div>

      <div className="flex items-center gap-4">
        <span className="font-mono text-lg text-white tabular-nums">
          {formatTime(timeElapsed)}
        </span>
        <button
          onClick={onEndSession}
          className={cn(
            'border border-danger text-danger px-4 py-1.5 rounded-lg text-sm',
            'hover:bg-danger/10 transition-colors'
          )}
        >
          End Session
        </button>
      </div>
    </nav>
  )
}
