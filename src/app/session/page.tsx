'use client'

import { useSessionStore } from '@/store/sessionStore'
import { useSession } from '@/hooks/useSession'
import SessionNavbar from '@/components/session/SessionNavbar'
import QuestionCard from '@/components/session/QuestionCard'
import AnswerCard from '@/components/session/AnswerCard'
import TopicBadge from '@/components/session/TopicBadge'
import LevelBadge from '@/components/session/LevelBadge'
import SessionLoadingScreen from '@/components/session/SessionLoadingScreen'

export default function SessionPage() {
  const { config, questions, currentIndex } = useSessionStore()
  const {
    answer, setAnswer, hint, isLoadingHint, isSubmitting, isLoading,
    timeElapsed, currentQuestion, handleSubmit, handleSkip, handleHint, handleEndSession,
  } = useSession()

  return (
    <main className="min-h-screen bg-bg-base pt-20 pb-12">
      <SessionNavbar
        currentIndex={currentIndex}
        totalQuestions={questions.length || config.questionCount}
        timeElapsed={timeElapsed}
        onEndSession={handleEndSession}
      />

      {isLoading ? (
        <SessionLoadingScreen />
      ) : currentQuestion ? (
        <div className="max-w-3xl mx-auto px-4 space-y-4 mt-6">
          <div className="flex gap-2 items-center">
            <TopicBadge topic={currentQuestion.topic} />
            <LevelBadge level={config.level} />
            <span className="text-text-muted text-sm ml-auto">
              Question {currentIndex + 1} of {questions.length}
            </span>
          </div>

          <QuestionCard
            question={currentQuestion}
            hint={hint}
            isLoadingHint={isLoadingHint}
            onHint={handleHint}
          />

          <AnswerCard
            value={answer}
            onChange={setAnswer}
            onSubmit={handleSubmit}
            onSkip={handleSkip}
            isSubmitting={isSubmitting}
            maxChars={500}
          />
        </div>
      ) : null}
    </main>
  )
}
