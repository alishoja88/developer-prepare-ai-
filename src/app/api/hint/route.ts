import { NextRequest } from 'next/server'
import openai from '@/lib/openai'

export async function POST(req: NextRequest) {
  try {
    const { question, topic, level } = await req.json()

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: `Give a brief hint (2-3 sentences) for this ${level} interview question about ${topic}: "${question}". Point the candidate in the right direction without revealing the full answer.`,
        },
      ],
      temperature: 0.5,
    })

    return Response.json({ hint: response.choices[0].message.content })
  } catch (error) {
    console.error('[/api/hint]', error)
    return Response.json({ error: 'Failed to generate hint' }, { status: 500 })
  }
}
