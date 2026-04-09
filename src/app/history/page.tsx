'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Braces, Bot } from 'lucide-react'
import { getHistory } from '@/lib/utils'
import { cn } from '@/lib/utils'
import StatsOverview from '@/components/history/StatsOverview'
import SessionCard from '@/components/history/SessionCard'
import type { HistorySession, Topic } from '@/types'

const FILTERS: { value: 'all' | Topic; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'react', label: 'React' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'css', label: 'CSS' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'nodejs', label: 'Node.js' },
  { value: 'python', label: 'Python' },
  { value: 'java', label: 'Java' },
  { value: 'springboot', label: 'Spring Boot' },
  { value: 'nosql', label: 'NoSQL' },
  { value: 'mysql', label: 'MySQL' },
]

function EmptyState() {
  return (
    <div className="text-center py-20">
      <Bot className="w-16 h-16 text-text-muted mx-auto" />
      <p className="text-xl text-white mt-4">No sessions yet</p>
      <p className="text-text-muted mt-2 text-sm">Start your first practice session</p>
      <Link href="/" className="inline-block mt-6 bg-primary text-white px-6 py-3 rounded-full font-medium hover:bg-primary-hover transition-colors">
        Start Practice →
      </Link>
    </div>
  )
}

export default function HistoryPage() {
  const [sessions, setSessions] = useState<HistorySession[]>([])
  const [filter, setFilter] = useState<'all' | Topic>('all')
  const [sortBy, setSortBy] = useState<'date' | 'score'>('date')

  useEffect(() => { setSessions(getHistory()) }, [])

  const handleClear = () => {
    if (!confirm('Clear all history?')) return
    localStorage.removeItem('devprep-history')
    setSessions([])
  }

  const filtered = filter === 'all' ? sessions : sessions.filter((s) => (s.config.topics ?? []).includes(filter as Topic))
  const sorted = [...filtered].sort((a, b) =>
    sortBy === 'score' ? b.averageScore - a.averageScore : new Date(b.date).getTime() - new Date(a.date).getTime()
  )

  return (
    <main className="min-h-screen bg-bg-base pt-20 pb-16">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-base border-b border-border px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-1">
          <Braces className="w-5 h-5 text-white" />
          <span className="font-bold text-white text-lg ml-1">DevPrep</span>
        </Link>
        <span className="text-white font-medium text-sm">Practice History</span>
        <Link href="/" className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-primary-hover transition-colors">
          New Session
        </Link>
      </nav>

      <div className="max-w-4xl mx-auto px-4">
        <div className="flex justify-between items-center pt-8 pb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">Your Progress</h1>
            <p className="text-text-muted mt-1 text-sm">{sessions.length} sessions completed</p>
          </div>
          {sessions.length > 0 && (
            <button onClick={handleClear} className="text-danger text-sm hover:underline">
              Clear history
            </button>
          )}
        </div>

        <StatsOverview sessions={sessions} />

        {sessions.length > 0 && (
          <div className="flex items-center justify-between mt-6 mb-4">
            <div className="flex gap-2 flex-wrap">
              {FILTERS.map((f) => (
                <button key={f.value} onClick={() => setFilter(f.value)}
                  className={cn('px-3 py-1.5 rounded-full text-xs font-medium transition-colors border',
                    filter === f.value ? 'bg-primary text-white border-primary' : 'border-border text-text-muted hover:text-white'
                  )}>
                  {f.label}
                </button>
              ))}
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as 'date' | 'score')}
              className="bg-bg-card border border-border rounded-lg text-white text-sm px-3 py-2 outline-none">
              <option value="date">Latest first</option>
              <option value="score">Highest score</option>
            </select>
          </div>
        )}

        {sorted.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="space-y-4">
            {sorted.map((s, i) => <SessionCard key={s.id} session={s} index={i} />)}
          </div>
        )}
      </div>
    </main>
  )
}
