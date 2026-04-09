'use client'

import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface AnswerCardProps {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
  onSkip: () => void
  isSubmitting: boolean
  maxChars?: number
}

export default function AnswerCard({
  value,
  onChange,
  onSubmit,
  onSkip,
  isSubmitting,
  maxChars = 1000,
}: AnswerCardProps) {
  const isOverLimit = value.length > maxChars

  return (
    <div className="max-w-3xl mx-auto mt-4">
      <p className="text-white font-semibold mb-2">Your Answer</p>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type your answer here..."
        disabled={isSubmitting}
        className={cn(
          'w-full min-h-[220px] bg-bg-input rounded-xl p-4 resize-none',
          'text-sm text-white placeholder:text-text-muted leading-relaxed',
          'border border-l-4 border-border border-l-primary',
          'focus:border-primary focus:outline-none transition-colors',
          'disabled:opacity-60'
        )}
      />

      <div className="flex justify-end text-xs mt-1 px-1">
        <span className={cn('tabular-nums', isOverLimit ? 'text-danger' : 'text-text-muted')}>
          {value.length} / {maxChars} chars
        </span>
      </div>

      <motion.button
        onClick={onSubmit}
        disabled={isSubmitting || isOverLimit || value.trim().length === 0}
        whileTap={{ scale: 0.98 }}
        className={cn(
          'mt-4 w-full py-4 rounded-xl bg-primary text-white font-semibold text-base',
          'hover:bg-primary-hover transition-colors',
          'disabled:opacity-50 disabled:cursor-not-allowed'
        )}
      >
        {isSubmitting ? (
          <span className="flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            Evaluating...
          </span>
        ) : (
          'Submit Answer →'
        )}
      </motion.button>

      <p
        onClick={onSkip}
        className="mt-3 text-center text-sm text-text-muted hover:text-danger transition-colors cursor-pointer"
      >
        Skip this question →
      </p>
    </div>
  )
}
