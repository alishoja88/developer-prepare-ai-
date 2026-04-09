export type Role = 'frontend' | 'backend' | 'fullstack'
export type Level = 'junior' | 'mid' | 'senior'
export type Topic =
  | 'react'
  | 'typescript'
  | 'css'
  | 'frontend'
  | 'backend'
  | 'nodejs'
  | 'python'
  | 'java'
  | 'springboot'
  | 'nosql'
  | 'mysql'

export type QuestionCount = 3 | 5 | 10

export interface SessionConfig {
  role: Role
  level: Level
  topics: Topic[]
  questionCount: QuestionCount
}

export interface Question {
  id: string
  text: string
  topic: Topic
  level: Level
}

export interface Answer {
  questionId: string
  text: string
  timeSpent: number
}

export interface Feedback {
  questionId: string
  score: number
  strengths: string[]
  improvements: string[]
  modelAnswer: string
}

export interface HistorySession {
  id: string | number
  date: string
  config: SessionConfig
  averageScore: number
  totalQuestions: number
  totalTime: number
  questions: Question[]
  answers: Answer[]
  feedbacks: Feedback[]
}

export interface SessionResult {
  config: SessionConfig
  questions: Question[]
  answers: Answer[]
  feedbacks: Feedback[]
  totalTime: number
  averageScore: number
}
