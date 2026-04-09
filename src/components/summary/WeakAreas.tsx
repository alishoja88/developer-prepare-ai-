'use client'

import { cn } from '@/lib/utils'
import { TOPICS } from '@/constants'
import type { Question, Feedback } from '@/types'

interface WeakAreasProps {
  feedbacks: Feedback[]
  questions: Question[]
  onPracticeWeak: () => void
}

export default function WeakAreas({ feedbacks, questions, onPracticeWeak }: WeakAreasProps) {
  const weakTopics = Array.from(
    new Set(
      questions
        .filter((_, i) => (feedbacks[i]?.score ?? 10) < 7)
        .map((q) => q.topic)
    )
  )

  if (weakTopics.length === 0) {
    return (
      <div className="bg-bg-card border border-border rounded-2xl p-6 text-center">
        <p className="text-success text-sm">🎉 No weak areas! Great performance.</p>
      </div>
    )
  }

  return (
    <div className="bg-bg-card border border-border rounded-2xl p-6">
      <p className="font-semibold text-white mb-4">Areas to improve</p>

      <div className="flex flex-wrap gap-2">
        {weakTopics.map((topic) => {
          const label = TOPICS.find((t) => t.value === topic)?.label ?? topic
          return (
            <span
              key={topic}
              className={cn(
                'bg-warning/20 text-warning border border-warning/30',
                'px-4 py-1.5 rounded-full text-sm'
              )}
            >
              {label}
            </span>
          )
        })}
      </div>

      <button
        onClick={onPracticeWeak}
        className="mt-6 w-full bg-primary text-white py-4 rounded-xl font-semibold hover:bg-primary-hover transition-colors"
      >
        Practice weak areas →
      </button>
    </div>
  )
}
