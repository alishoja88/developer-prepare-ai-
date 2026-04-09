import { useState, useEffect, useRef } from 'react'
import { useRouter } from 'next/navigation'
import { useSessionStore } from '@/store/sessionStore'

export function useSession() {
  const router = useRouter()
  const {
    config, questions, currentIndex, setQuestions, addAnswer, addFeedback, nextQuestion, reset,
  } = useSessionStore()

  const [answer, setAnswer] = useState('')
  const [hint, setHint] = useState<string | null>(null)
  const [isLoadingHint, setIsLoadingHint] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [timeElapsed, setTimeElapsed] = useState(0)
  const hasFetched = useRef(false)

  useEffect(() => {
    const id = setInterval(() => setTimeElapsed((t) => t + 1), 1000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    // StrictMode runs effects twice in dev — this ref prevents double-fetch
    if (hasFetched.current) return

    const state = useSessionStore.getState()

    // Already in the middle of a session — don't re-fetch
    if (state.questions.length > 0) return

    hasFetched.current = true

    // Fresh session — fetch with the config that was set when user clicked Start
    const currentConfig = state.config
    reset()
    setIsLoading(true)
    fetch('/api/question', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(currentConfig),
    })
      .then((r) => r.json())
      .then((data) => setQuestions(data.questions ?? []))
      .catch(console.error)
      .finally(() => setIsLoading(false))
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const currentQuestion = questions[currentIndex]

  const handleSubmit = async () => {
    if (!currentQuestion) return
    setIsSubmitting(true)
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.text,
          answer,
          level: config.level,
          topic: currentQuestion.topic,
        }),
      })
      const data = await res.json()
      addAnswer({ questionId: currentQuestion.id, text: answer, timeSpent: timeElapsed })
      addFeedback({ ...data.feedback, questionId: currentQuestion.id })
      router.push('/feedback')
    } catch {
      setIsSubmitting(false)
    }
  }

  const handleSkip = () => {
    if (!currentQuestion) return
    addAnswer({ questionId: currentQuestion.id, text: '', timeSpent: timeElapsed })
    addFeedback({ questionId: currentQuestion.id, score: 0, strengths: [], improvements: ['Question was skipped'], modelAnswer: '' })
    if (currentIndex + 1 >= questions.length) {
      router.push('/summary')
    } else {
      nextQuestion()
      setAnswer('')
      setHint(null)
    }
  }

  const handleHint = async () => {
    if (!currentQuestion || isLoadingHint) return
    setIsLoadingHint(true)
    try {
      const res = await fetch('/api/hint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: currentQuestion.text, topic: currentQuestion.topic, level: config.level }),
      })
      const data = await res.json()
      setHint(data.hint)
    } catch {
      setHint('Think about the core concepts related to this topic.')
    } finally {
      setIsLoadingHint(false)
    }
  }

  return {
    answer, setAnswer, hint, isLoadingHint, isSubmitting,
    isLoading, timeElapsed, currentQuestion,
    handleSubmit, handleSkip, handleHint,
    handleEndSession: () => router.push('/summary'),
  }
}
