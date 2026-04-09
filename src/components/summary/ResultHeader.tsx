'use client'

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { ROLES, LEVELS } from '@/constants'
import type { SessionConfig } from '@/types'

interface ResultHeaderProps {
  averageScore: number
  totalQuestions: number
  totalTime: number
  config: SessionConfig
}

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0')
  const s = (seconds % 60).toString().padStart(2, '0')
  return `${m}:${s}`
}

function scoreColor(score: number) {
  if (score >= 7) return 'text-success'
  if (score >= 5) return 'text-warning'
  return 'text-danger'
}

const stats = (avg: number, total: number, time: number) => [
  { value: avg.toFixed(1), suffix: ' / 10', label: 'Average Score', color: scoreColor(avg) },
  { value: String(total), suffix: '', label: 'Questions Answered', color: 'text-success' },
  { value: formatTime(time), suffix: '', label: 'Total Time', color: 'text-primary' },
]

export default function ResultHeader({ averageScore, totalQuestions, totalTime, config }: ResultHeaderProps) {
  const roleLabel = ROLES.find((r) => r.value === config.role)?.label ?? config.role
  const levelLabel = LEVELS.find((l) => l.value === config.level)?.label ?? config.level

  return (
    <div className="text-center pt-8 pb-6">
      <h1 className="text-4xl font-bold text-white">Session Complete! 🎉</h1>
      <p className="text-text-muted mt-2 text-sm">
        {roleLabel} · {levelLabel} · {totalQuestions} questions
      </p>

      <div className="mt-8 grid grid-cols-3 gap-4 max-w-2xl mx-auto">
        {stats(averageScore, totalQuestions, totalTime).map((s, i) => (
          <motion.div
            key={s.label}
            className="bg-bg-card border border-border rounded-2xl p-6 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <p className={cn('text-4xl font-bold tabular-nums', s.color)}>
              {s.value}<span className="text-xl">{s.suffix}</span>
            </p>
            <p className="text-text-muted text-xs mt-2">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
