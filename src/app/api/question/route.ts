import { NextRequest } from 'next/server'
import openai from '@/lib/openai'

const topicDescriptions: Record<string, string> = {
  react: 'React.js — hooks, components, state management, lifecycle, context, performance',
  typescript: 'TypeScript — types, interfaces, generics, decorators, utility types',
  css: 'CSS — flexbox, grid, animations, responsive design, specificity',
  frontend: 'Frontend — browser APIs, DOM, performance, accessibility, web vitals',
  backend: 'Backend — REST APIs, authentication, middleware, error handling',
  nodejs: 'Node.js — event loop, streams, modules, npm, Express, async patterns',
  python: 'Python — OOP, decorators, generators, async, common libraries',
  java: 'Java — OOP, collections, streams, concurrency, JVM',
  springboot: 'Spring Boot — REST, dependency injection, JPA, security, annotations',
  nosql: 'NoSQL/MongoDB — documents, aggregation, indexing, schema design',
  mysql: 'MySQL/SQL — queries, joins, indexes, transactions, optimization',
}

export async function POST(req: NextRequest) {
  try {
    const { role, level, topics, questionCount } = await req.json()

    const topicsArray: string[] = Array.isArray(topics) ? topics : [topics]
    const selectedTopic = topicsArray[0]
    const description = topicDescriptions[selectedTopic] ?? selectedTopic

    const prompt = `You are a senior ${role} developer conducting a technical interview.

IMPORTANT: Generate ONLY questions about ${selectedTopic.toUpperCase()} (${description}).

Do NOT ask about any other technology. All ${questionCount} questions must be specifically about ${selectedTopic}.

Difficulty level: ${level}

Return this exact JSON format:
{
  "questions": [
    {
      "id": "q1",
      "text": "Your question here?",
      "topic": "${selectedTopic}",
      "level": "${level}"
    }
  ]
}

Generate exactly ${questionCount} questions.
Every question.topic must be exactly "${selectedTopic}".`

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.7,
      response_format: { type: 'json_object' },
    })

    const content = response.choices[0].message.content

    let questions: unknown[] = []
    try {
      const parsed = JSON.parse(content ?? '{}')
      if (Array.isArray(parsed)) {
        questions = parsed
      } else if (Array.isArray(parsed.questions)) {
        questions = parsed.questions
      } else if (Array.isArray(parsed.data)) {
        questions = parsed.data
      } else {
        const firstArray = Object.values(parsed).find((v) => Array.isArray(v))
        questions = (firstArray as unknown[]) ?? []
      }
    } catch (e) {
      console.error('[/api/question] Parse error:', e)
      return Response.json({ error: 'Failed to parse questions' }, { status: 500 })
    }

    // Enforce the correct topic on every question regardless of GPT output
    questions = questions.map((q) => ({
      ...(q as object),
      topic: selectedTopic,
    }))

    return Response.json({ questions })
  } catch (error) {
    console.error('[/api/question]', error)
    return Response.json({ error: 'Failed to generate questions' }, { status: 500 })
  }
}
