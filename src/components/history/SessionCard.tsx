'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { cn, formatDate, formatTime } from '@/lib/utils'
import { TOPICS, ROLES, LEVELS } from '@/constants'
import type { HistorySession } from '@/types'

interface SessionCardProps { session: HistorySession; index: number }

function scoreRing(score: number) {
  if (score >= 7) return { ring: 'border-success text-success', bar: 'bg-success' }
  if (score >= 5) return { ring: 'border-warning text-warning', bar: 'bg-warning' }
  return { ring: 'border-danger text-danger', bar: 'bg-danger' }
}
function scoreBadgeCls(score: number) {
  if (score >= 7) return 'bg-success/20 text-success'
  if (score >= 5) return 'bg-warning/20 text-warning'
  return 'bg-danger/20 text-danger'
}

export default function SessionCard({ session, index }: SessionCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const { ring, bar } = scoreRing(session.averageScore)
  const roleLabel = ROLES.find((r) => r.value === session.config.role)?.label ?? session.config.role
  const levelLabel = LEVELS.find((l) => l.value === session.config.level)?.label ?? session.config.level
  const hasFeedbacks = (session.feedbacks ?? []).length > 0
  const isIncomplete = (session.feedbacks ?? []).length < session.totalQuestions

  return (
    <motion.div
      className="bg-bg-card border border-border rounded-2xl p-6 transition-colors cursor-pointer hover:border-primary/50"
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      onClick={() => hasFeedbacks && setIsExpanded((v) => !v)}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-text-muted text-sm">{formatDate(session.date)}</p>
          <p className="text-white font-semibold mt-1">{roleLabel} · {levelLabel}</p>
        </div>
        <div className="flex items-center gap-3">
          <div className={cn('w-14 h-14 rounded-full border-2 flex flex-col items-center justify-center shrink-0', ring)}>
            <span className="text-base font-bold leading-none">{session.averageScore.toFixed(1)}</span>
            <span className="text-[10px] text-text-muted leading-none">/ 10</span>
          </div>
          {hasFeedbacks && (
            <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.2 }}>
              <ChevronDown className="w-4 h-4 text-text-muted" />
            </motion.div>
          )}
        </div>
      </div>

      <div className="mt-4 flex gap-2 flex-wrap">
        {(session.config.topics ?? []).map((t) => (
          <span key={t} className="bg-primary/10 text-primary text-xs px-3 py-1 rounded-full">
            {TOPICS.find((tp) => tp.value === t)?.label ?? t}
          </span>
        ))}
      </div>

      <div className="mt-4 flex justify-between text-sm text-text-muted">
        <span className="flex items-center gap-2">
          {session.totalQuestions} questions
          {isIncomplete && <span className="text-warning text-xs">· Incomplete session</span>}
        </span>
        <span>⏱ {formatTime(session.totalTime ?? 0)}</span>
      </div>

      <div className="mt-3 h-1 bg-border rounded-full overflow-hidden">
        <motion.div className={cn('h-full rounded-full', bar)} initial={{ width: 0 }}
          animate={{ width: `${session.averageScore * 10}%` }}
          transition={{ duration: 0.8, delay: index * 0.05 + 0.2, ease: 'easeOut' }} />
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
            <div className="mt-4 pt-4 border-t border-border space-y-3">
              {(session.feedbacks ?? []).map((fb, i) => {
                const question = session.questions?.[i]
                const answer = session.answers?.[i]
                const topicLabel = TOPICS.find((t) => t.value === question?.topic)?.label ?? question?.topic ?? '—'
                return (
                  <div key={i} className="border border-border rounded-xl p-4 space-y-3">
                    <div className="flex items-center gap-2">
                      <span className={cn('w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0', scoreBadgeCls(fb.score))}>
                        {fb.score}
                      </span>
                      <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">{topicLabel}</span>
                      {answer?.text === '' && <span className="text-xs text-warning">Skipped</span>}
                    </div>
                    <div>
                      <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Question</p>
                      <p className="text-sm text-white leading-relaxed">{question?.text ?? 'Question not available'}</p>
                    </div>
                    {answer?.text && (
                      <div>
                        <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Your Answer</p>
                        <p className="text-sm text-text-secondary leading-relaxed line-clamp-3 font-mono bg-bg-input rounded-lg p-3">
                          {answer.text}
                        </p>
                      </div>
                    )}
                    <div className="grid grid-cols-2 gap-2">
                      {fb.strengths?.[0] && <p className="text-xs text-success">✓ {fb.strengths[0]}</p>}
                      {fb.improvements?.[0] && <p className="text-xs text-danger">✗ {fb.improvements[0]}</p>}
                    </div>
                  </div>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
