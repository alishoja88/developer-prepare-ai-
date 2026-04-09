'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { TOPICS } from '@/constants'
import type { Question, Feedback } from '@/types'

interface QuestionBreakdownProps {
  questions: Question[]
  feedbacks: Feedback[]
}

function scoreColor(score: number) {
  if (score >= 7) return { bar: 'bg-success', text: 'text-success' }
  if (score >= 5) return { bar: 'bg-warning', text: 'text-warning' }
  return { bar: 'bg-danger', text: 'text-danger' }
}

export default function QuestionBreakdown({ questions, feedbacks }: QuestionBreakdownProps) {
  return (
    <div className="bg-bg-card border border-border rounded-2xl p-6">
      <p className="font-semibold text-white mb-4">Question Breakdown</p>
      <div className="space-y-4">
        {questions.map((q, i) => {
          const fb = feedbacks.find((f) => f.questionId === q.id)
          const score = fb?.score ?? 0
          const { bar, text } = scoreColor(score)
          const topicLabel = TOPICS.find((t) => t.value === q.topic)?.label ?? q.topic

          return (
            <div key={q.id} className="flex items-center gap-4">
              <span className="bg-primary/20 text-primary text-xs px-2.5 py-1 rounded-full shrink-0 whitespace-nowrap">
                {topicLabel}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-white truncate">
                  <span className="text-text-muted text-xs mr-1">Q{i + 1}</span>
                  {q.text}
                </p>
                <div className="mt-1.5 h-1.5 bg-border rounded-full overflow-hidden">
                  <motion.div
                    className={cn('h-full rounded-full', bar)}
                    initial={{ width: 0 }}
                    animate={{ width: `${score * 10}%` }}
                    transition={{ duration: 0.8, delay: i * 0.08, ease: 'easeOut' }}
                  />
                </div>
              </div>
              <span className={cn('text-sm font-mono font-semibold shrink-0', text)}>
                {score}/10
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
