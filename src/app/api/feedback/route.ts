import { NextRequest } from 'next/server'
import openai from '@/lib/openai'

export async function POST(req: NextRequest) {
  try {
    const { question, answer, level, topic } = await req.json()

    const prompt = `You are a senior developer reviewing a ${level} candidate's interview answer.

Question: ${question}
Candidate's Answer: ${answer}
Topic: ${topic}

Evaluate the answer and return ONLY this JSON:
{
  "score": <number 1-10>,
  "strengths": [<string>, <string>, <string>],
  "improvements": [<string>, <string>, <string>],
  "modelAnswer": "<ideal answer in 3-4 sentences>"
}

Be specific and constructive. No extra text.`

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.3,
      response_format: { type: 'json_object' },
    })

    const content = response.choices[0].message.content
    const feedback = JSON.parse(content ?? '{}')

    return Response.json({ feedback })
  } catch (error) {
    console.error('Feedback API error:', error)
    return Response.json({ error: 'Failed to generate feedback' }, { status: 500 })
  }
}
