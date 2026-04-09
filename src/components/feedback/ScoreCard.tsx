'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import CircleProgress from './CircleProgress'
import { cn } from '@/lib/utils'
import type { Topic, Level } from '@/types'
import { TOPICS } from '@/constants'

interface ScoreCardProps {
  score: number
  topic: Topic
  level: Level
}

function scoreLabel(score: number) {
  if (score >= 8) return { text: 'Excellent! 🎉', cls: 'text-success' }
  if (score >= 6) return { text: 'Good answer! 👍', cls: 'text-warning' }
  if (score >= 4) return { text: 'Keep practicing 💪', cls: 'text-warning' }
  return { text: 'Needs improvement', cls: 'text-danger' }
}

export default function ScoreCard({ score, topic, level }: ScoreCardProps) {
  const [display, setDisplay] = useState(0)
  const label = scoreLabel(score)
  const topicLabel = TOPICS.find((t) => t.value === topic)?.label ?? topic

  useEffect(() => {
    const start = Date.now()
    const duration = 1500
    const tick = setInterval(() => {
      const progress = Math.min((Date.now() - start) / duration, 1)
      setDisplay(Math.round(progress * score))
      if (progress >= 1) clearInterval(tick)
    }, 16)
    return () => clearInterval(tick)
  }, [score])

  return (
    <motion.div
      className="bg-bg-card border border-border rounded-2xl p-8 flex items-center justify-between"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-7xl font-bold text-white tabular-nums">{display}</span>
          <span className="text-3xl text-text-muted">/ 10</span>
        </div>
        <p className={cn('font-semibold mt-1', label.cls)}>{label.text}</p>
        <div className="mt-3 flex items-center gap-2">
          <span className="bg-primary/20 text-primary text-xs px-3 py-1 rounded-full">{topicLabel}</span>
          <span className="bg-bg-input border border-border text-text-secondary text-xs px-3 py-1 rounded-full capitalize">{level}</span>
        </div>
      </div>
      <CircleProgress score={score} />
    </motion.div>
  )
}
