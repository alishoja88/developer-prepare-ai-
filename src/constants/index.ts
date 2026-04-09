import type { Role, Level, Topic, QuestionCount } from '@/types'

export const ROLES: { value: Role; label: string }[] = [
  { value: 'frontend', label: 'Frontend Dev' },
  { value: 'backend', label: 'Backend Dev' },
  { value: 'fullstack', label: 'Full Stack Dev' },
]

export const LEVELS: { value: Level; label: string }[] = [
  { value: 'junior', label: 'Junior (0-2 yr)' },
  { value: 'mid', label: 'Mid-level (2-4 yr)' },
  { value: 'senior', label: 'Senior (4+ yr)' },
]

export const TOPICS_BY_ROLE: Record<Role, { value: Topic; label: string }[]> = {
  frontend: [
    { value: 'react', label: 'React' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'css', label: 'CSS / Layout' },
    { value: 'frontend', label: 'Frontend Concepts' },
    { value: 'backend', label: 'Backend / Node.js' },
  ],
  backend: [
    { value: 'typescript', label: 'TypeScript' },
    { value: 'nodejs', label: 'Node.js' },
    { value: 'python', label: 'Python' },
    { value: 'java', label: 'Java' },
    { value: 'springboot', label: 'Spring Boot' },
  ],
  fullstack: [
    { value: 'react', label: 'React' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'nodejs', label: 'Node.js' },
    { value: 'python', label: 'Python' },
    { value: 'nosql', label: 'NoSQL' },
    { value: 'mysql', label: 'MySQL' },
  ],
}

export const DEFAULT_TOPICS_BY_ROLE: Record<Role, Topic[]> = {
  frontend: ['react'],
  backend: ['nodejs'],
  fullstack: ['react'],
}

// Flat deduped list of all topics — used for label lookups across the app
const _topicMap = new Map<Topic, string>()
Object.values(TOPICS_BY_ROLE)
  .flat()
  .forEach(({ value, label }) => _topicMap.set(value, label))

export const TOPICS: { value: Topic; label: string }[] = Array.from(_topicMap.entries()).map(
  ([value, label]) => ({ value, label })
)

export const QUESTION_COUNTS: { value: QuestionCount; label: string }[] = [
  { value: 3, label: '3 quick' },
  { value: 5, label: '5 standard' },
  { value: 10, label: '10 deep dive' },
]
