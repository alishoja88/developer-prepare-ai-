'use client'

import { motion } from 'framer-motion'
import { Bot, Loader2 } from 'lucide-react'
import type { Question } from '@/types'

interface QuestionCardProps {
  question: Question
  onHint: () => void
  hint: string | null
  isLoadingHint: boolean
}

export default function QuestionCard({
  question,
  onHint,
  hint,
  isLoadingHint,
}: QuestionCardProps) {
  const words = question.text.split(' ')

  return (
    <div className="max-w-3xl mx-auto bg-bg-card rounded-2xl p-6 border border-border">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
          <Bot className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-bold text-white text-sm">Interviewer</p>
          <p className="text-text-secondary text-xs">AI Interview Coach</p>
        </div>
      </div>

      <motion.p className="mt-4 text-xl font-medium text-white leading-relaxed">
        {words.map((word, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
          >
            {word}{' '}
          </motion.span>
        ))}
      </motion.p>

      <div className="mt-4">
        {!hint && !isLoadingHint && (
          <button
            onClick={onHint}
            className="text-primary text-sm hover:underline flex items-center gap-1"
          >
            💡 Hint available
          </button>
        )}
        {isLoadingHint && (
          <Loader2 className="w-4 h-4 text-primary animate-spin" />
        )}
        {hint && (
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-3 text-sm text-primary mt-2">
            {hint}
          </div>
        )}
      </div>
    </div>
  )
}
