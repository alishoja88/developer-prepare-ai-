'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSessionStore } from '@/store/sessionStore'
import FeedbackNavbar from '@/components/feedback/FeedbackNavbar'
import ScoreCard from '@/components/feedback/ScoreCard'
import FeedbackBreakdown from '@/components/feedback/FeedbackBreakdown'
import ModelAnswer from '@/components/feedback/ModelAnswer'
import { cn } from '@/lib/utils'

export default function FeedbackPage() {
  const router = useRouter()
  const { feedbacks, questions, currentIndex, nextQuestion, config } = useSessionStore()

  const currentFeedback = feedbacks[currentIndex]
  const currentQuestion = questions[currentIndex]
  const isLastQuestion = currentIndex >= questions.length - 1

  useEffect(() => {
    if (!feedbacks.length) router.replace('/session')
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  if (!currentFeedback || !currentQuestion) return null

  const handleNext = () => {
    if (isLastQuestion) {
      router.push('/summary')
    } else {
      nextQuestion()
      router.push('/session')
    }
  }

  const handleEnd = () => router.push('/summary')

  return (
    <main className="min-h-screen bg-bg-base pt-20 pb-12">
      <FeedbackNavbar
        currentIndex={currentIndex}
        totalQuestions={questions.length}
        onEndSession={handleEnd}
      />

      <div className="max-w-4xl mx-auto px-4 space-y-4 pt-8">
        <ScoreCard
          score={currentFeedback.score}
          topic={currentQuestion.topic}
          level={config.level}
        />

        <FeedbackBreakdown
          strengths={currentFeedback.strengths}
          improvements={currentFeedback.improvements}
        />

        <ModelAnswer
          modelAnswer={currentFeedback.modelAnswer}
          question={currentQuestion.text}
        />

        <div className="flex gap-4 pt-2">
          <button
            onClick={handleNext}
            className="flex-1 bg-primary text-white py-4 rounded-xl font-semibold text-lg hover:bg-primary-hover transition-colors"
          >
            {isLastQuestion ? 'View Session Summary →' : 'Next Question →'}
          </button>
          <button
            onClick={handleEnd}
            className={cn(
              'px-8 border border-border text-text-secondary rounded-xl',
              'hover:bg-bg-card transition-colors'
            )}
          >
            End Session
          </button>
        </div>

        <div className="flex justify-between text-sm text-text-muted pt-1 px-1">
          <span>Question {currentIndex + 1} of {questions.length}</span>
          <span>
            Avg score:{' '}
            <span className="text-white font-medium">
              {feedbacks.length > 0
                ? (feedbacks.reduce((s, f) => s + f.score, 0) / feedbacks.length).toFixed(1)
                : '—'}
            </span>
            {' '}/ 10
          </span>
        </div>
      </div>
    </main>
  )
}
