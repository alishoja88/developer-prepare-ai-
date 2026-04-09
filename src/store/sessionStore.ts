import { create } from 'zustand'
import type {
  SessionConfig,
  Question,
  Answer,
  Feedback,
} from '@/types'

interface SessionStore {
  config: SessionConfig
  questions: Question[]
  answers: Answer[]
  feedbacks: Feedback[]
  currentIndex: number
  isLoading: boolean
  setConfig: (config: Partial<SessionConfig>) => void
  setQuestions: (questions: Question[]) => void
  addAnswer: (answer: Answer) => void
  addFeedback: (feedback: Feedback) => void
  nextQuestion: () => void
  reset: () => void
}

const defaultConfig: SessionConfig = {
  role: 'frontend',
  level: 'mid',
  topics: ['react'],
  questionCount: 5,
}

export const useSessionStore = create<SessionStore>((set) => ({
  config: defaultConfig,
  questions: [],
  answers: [],
  feedbacks: [],
  currentIndex: 0,
  isLoading: false,
  setConfig: (config) =>
    set((state) => ({
      config: { ...state.config, ...config },
    })),
  setQuestions: (questions) => set({ questions }),
  addAnswer: (answer) =>
    set((state) => ({
      answers: [...state.answers, answer],
    })),
  addFeedback: (feedback) =>
    set((state) => ({
      feedbacks: [...state.feedbacks, feedback],
    })),
  nextQuestion: () =>
    set((state) => ({
      currentIndex: state.currentIndex + 1,
    })),
  reset: () =>
    set((state) => ({
      questions: [],
      answers: [],
      feedbacks: [],
      currentIndex: 0,
      isLoading: false,
      config: state.config,
    })),
}))
