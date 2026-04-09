'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useSessionStore } from '@/store/sessionStore'
import { ROLES, LEVELS, TOPICS_BY_ROLE, QUESTION_COUNTS, DEFAULT_TOPICS_BY_ROLE } from '@/constants'
import SelectPill from './SelectPill'
import type { Role, Topic } from '@/types'
import { cn } from '@/lib/utils'

export default function SetupCard() {
  const router = useRouter()
  const { config, setConfig, reset } = useSessionStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  const handleRoleChange = (role: Role) => {
    setConfig({ role, topics: DEFAULT_TOPICS_BY_ROLE[role] })
  }

  const handleTopicSelect = (topic: Topic) => {
    setConfig({ topics: [topic] })
  }

  const availableTopics = TOPICS_BY_ROLE[config.role]
  const topicLabel = availableTopics.find((a) => a.value === config.topics[0])?.label ?? config.topics[0] ?? '—'

  const summary = [
    ROLES.find((r) => r.value === config.role)?.label,
    LEVELS.find((l) => l.value === config.level)?.label,
    topicLabel,
    QUESTION_COUNTS.find((q) => q.value === config.questionCount)?.label,
  ].join(' • ')

  if (!mounted) {
    return (
      <div id="setup-card" className="mx-auto max-w-5xl px-6 mt-16 pb-24">
        <div className="bg-bg-card border border-border rounded-2xl p-12 h-[520px]" />
      </div>
    )
  }

  return (
    <motion.div id="setup-card" className="mx-auto max-w-5xl px-6 mt-16 pb-24"
      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.6 }}>
      <div className="bg-bg-card border border-border rounded-2xl p-12">
        <div className="flex items-start justify-between mb-10">
          <div>
            <p className="text-xs tracking-widest text-text-muted uppercase mb-1">Session Setup</p>
            <h2 className="text-2xl font-bold text-white">Configure your session</h2>
          </div>
          <span className="text-xs px-3 py-1 rounded-full bg-success/10 text-success border border-success/20 font-medium">
            Interview-ready in seconds
          </span>
        </div>

        <div className="space-y-8">
          {/* Role */}
          <div>
            <p className="text-sm text-text-secondary mb-3">I am a...</p>
            <div className="flex flex-wrap gap-2">
              {ROLES.map((r) => (
                <SelectPill key={r.value} label={r.label} selected={config.role === r.value}
                  onClick={() => handleRoleChange(r.value)} />
              ))}
            </div>
          </div>

          {/* Level */}
          <div>
            <p className="text-sm text-text-secondary mb-3">Experience level</p>
            <div className="flex flex-wrap gap-2">
              {LEVELS.map((l) => (
                <SelectPill key={l.value} label={l.label} selected={config.level === l.value}
                  onClick={() => setConfig({ level: l.value })} />
              ))}
            </div>
          </div>

          {/* Topics — animated when role changes */}
          <div>
            <p className="text-sm text-text-secondary mb-3">Topics to practice</p>
            <motion.div
              key={config.role}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className="flex flex-wrap gap-2"
            >
              {availableTopics.map((t) => (
                <button
                  key={t.value}
                  onClick={() => handleTopicSelect(t.value)}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium border transition-all',
                    config.topics[0] === t.value
                      ? 'bg-primary text-white border-primary'
                      : 'border-border text-text-secondary hover:border-primary/50 hover:text-white'
                  )}
                >
                  {t.label}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Question count */}
          <div>
            <p className="text-sm text-text-secondary mb-3">Questions per session</p>
            <div className="flex flex-wrap gap-2">
              {QUESTION_COUNTS.map((q) => (
                <SelectPill key={q.value} label={q.label} selected={config.questionCount === q.value}
                  onClick={() => setConfig({ questionCount: q.value })} />
              ))}
            </div>
          </div>
        </div>

        <button
          onClick={() => { reset(); router.push('/session') }}
          disabled={config.topics.length === 0}
          className={cn(
            'mt-10 w-full py-5 rounded-xl font-semibold text-base transition-colors',
            config.topics.length > 0
              ? 'bg-primary text-white hover:bg-primary-hover'
              : 'bg-border text-text-muted cursor-not-allowed'
          )}
        >
          Start Interview Session →
        </button>
        <p className="mt-3 text-center text-xs text-text-muted">{summary}</p>
      </div>
    </motion.div>
  )
}
