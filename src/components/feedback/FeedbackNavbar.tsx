'use client'

import { Braces } from 'lucide-react'
import { cn } from '@/lib/utils'

interface FeedbackNavbarProps {
  currentIndex: number
  totalQuestions: number
  onEndSession: () => void
}

export default function FeedbackNavbar({
  currentIndex,
  totalQuestions,
  onEndSession,
}: FeedbackNavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-base border-b border-border px-8 py-4 flex items-center justify-between">
      <div className="flex items-center gap-1">
        <Braces className="w-5 h-5 text-white" />
        <span className="font-bold text-white text-lg ml-1">DevPrep</span>
      </div>

      <span className="text-text-secondary text-sm">
        Feedback — Question{' '}
        <span className="text-white font-medium">{currentIndex + 1}</span>
        {' '}of {totalQuestions}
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
    </nav>
  )
}
