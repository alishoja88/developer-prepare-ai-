'use client'

import { useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { Braces } from 'lucide-react'
import { useSessionStore } from '@/store/sessionStore'
import { getHistory } from '@/lib/utils'
import ResultHeader from '@/components/summary/ResultHeader'
import TopicRadarChart from '@/components/summary/RadarChart'
import QuestionBreakdown from '@/components/summary/QuestionBreakdown'
import WeakAreas from '@/components/summary/WeakAreas'

export default function SummaryPage() {
  const router = useRouter()
  const { config, questions, feedbacks, answers, reset } = useSessionStore()

  const hasSaved = useRef(false)

  useEffect(() => {
    if (hasSaved.current) return
    if (feedbacks.length === 0) { router.replace('/'); return }

    hasSaved.current = true

    const now = Date.now()
    const averageScore = feedbacks.reduce((s, f) => s + f.score, 0) / feedbacks.length
    const totalTime = answers.reduce((s, a) => s + a.timeSpent, 0)

    const session = {
      id: now,
      date: new Date().toISOString(),
      config,
      averageScore,
      totalQuestions: questions.length,
      totalTime,
      questions,
      answers,
      feedbacks,
    }

    const existing = getHistory()
    const last = existing[0]
    const isDuplicate =
      last &&
      typeof last.id === 'number' &&
      Math.abs((last.id as number) - now) < 5000 &&
      last.totalQuestions === session.totalQuestions &&
      last.averageScore === session.averageScore

    if (!isDuplicate) {
      localStorage.setItem('devprep-history', JSON.stringify([session, ...existing].slice(0, 20)))
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (feedbacks.length === 0) return null

  const averageScore = feedbacks.reduce((s, f) => s + f.score, 0) / feedbacks.length
  const totalTime = answers.reduce((s, a) => s + a.timeSpent, 0)

  const radarData = Array.from(new Set(questions.map((q) => q.topic))).map((topic) => {
    const relevant = feedbacks.filter((_, i) => questions[i]?.topic === topic)
    const avg = relevant.length ? relevant.reduce((s, f) => s + f.score, 0) / relevant.length : 0
    return { topic, score: Math.round(avg * 10) / 10 }
  })

  const handleNewSession = () => { reset(); router.push('/') }

  const handlePracticeWeak = () => {
    reset()
    router.push('/session')
  }

  return (
    <main className="min-h-screen bg-bg-base pb-16">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-base border-b border-border px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Braces className="w-5 h-5 text-white" />
          <span className="font-bold text-white text-lg ml-1">DevPrep</span>
        </div>
        <span className="text-xs px-3 py-1 rounded-full bg-success/10 text-success border border-success/20 font-medium">
          Session Complete
        </span>
        <button onClick={handleNewSession}
          className="bg-primary text-white px-4 py-2 rounded-full text-sm font-medium hover:bg-primary-hover transition-colors">
          New Session
        </button>
      </nav>

      <div className="max-w-4xl mx-auto px-4 pt-16">
        <ResultHeader
          averageScore={averageScore}
          totalQuestions={questions.length}
          totalTime={totalTime}
          config={config}
        />

        <div className="grid grid-cols-2 gap-4 mt-4">
          <TopicRadarChart scores={radarData} />
          <QuestionBreakdown questions={questions} feedbacks={feedbacks} />
        </div>

        <div className="mt-4">
          <WeakAreas feedbacks={feedbacks} questions={questions} onPracticeWeak={handlePracticeWeak} />
        </div>
      </div>
    </main>
  )
}
