'use client'

import { cn } from '@/lib/utils'
import { TOPICS } from '@/constants'
import type { HistorySession } from '@/types'

interface StatsOverviewProps {
  sessions: HistorySession[]
}

function scoreColor(score: number) {
  if (score >= 7) return 'text-success'
  if (score >= 5) return 'text-warning'
  return 'text-danger'
}

export default function StatsOverview({ sessions }: StatsOverviewProps) {
  if (sessions.length === 0) return null

  const allScores = sessions.map((s) => s.averageScore)
  const overallAvg = allScores.reduce((a, b) => a + b, 0) / allScores.length
  const bestScore = Math.max(...allScores)
  const totalQuestions = sessions.reduce((sum, s) => sum + s.totalQuestions, 0)

  const allFeedbacksWithTopics = sessions.flatMap((session) =>
    (session.feedbacks ?? []).map((f, i) => ({
      score: f.score,
      topic: session.questions?.[i]?.topic ?? session.config.topics?.[0] ?? '',
    }))
  )
  const topicMap = allFeedbacksWithTopics.reduce((acc, { topic, score }) => {
    if (!acc[topic]) acc[topic] = []
    acc[topic].push(score)
    return acc
  }, {} as Record<string, number[]>)

  const topicAverages = Object.entries(topicMap).map(([topic, scores]) => ({
    topic,
    avg: scores.reduce((s, n) => s + n, 0) / scores.length,
  }))
  const strongest = [...topicAverages].sort((a, b) => b.avg - a.avg)[0]?.topic ?? '—'
  const weakest = [...topicAverages].sort((a, b) => a.avg - b.avg)[0]?.topic ?? '—'
  const strongLabel = TOPICS.find((t) => t.value === strongest)?.label ?? strongest
  const weakLabel = TOPICS.find((t) => t.value === weakest)?.label ?? weakest

  const stats = [
    { value: String(sessions.length), label: 'Total Sessions', color: 'text-primary' },
    { value: `${overallAvg.toFixed(1)}/10`, label: 'Avg Score', color: scoreColor(overallAvg) },
    { value: `${bestScore.toFixed(1)}/10`, label: 'Best Score', color: 'text-success' },
    { value: String(totalQuestions), label: 'Questions Answered', color: 'text-white' },
  ]

  return (
    <div>
      <div className="grid grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-bg-card border border-border rounded-2xl p-5 text-center">
            <p className={cn('text-3xl font-bold tabular-nums', s.color)}>{s.value}</p>
            <p className="text-text-muted text-xs mt-1">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-4 mt-4">
        <div className="bg-bg-card border border-border rounded-xl p-4">
          <p className="text-success text-sm font-medium">💪 Strongest: {strongLabel}</p>
        </div>
        <div className="bg-bg-card border border-border rounded-xl p-4">
          <p className="text-warning text-sm font-medium">📈 Needs work: {weakLabel}</p>
        </div>
      </div>
    </div>
  )
}
