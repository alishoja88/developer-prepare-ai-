'use client'

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts'

interface RadarChartProps {
  scores: { topic: string; score: number }[]
}

export default function TopicRadarChart({ scores }: RadarChartProps) {
  const data = scores.map((s) => ({
    topic: s.topic.toUpperCase(),
    score: s.score,
    fullMark: 10,
  }))

  return (
    <div className="bg-bg-card border border-border rounded-2xl p-6">
      <p className="font-semibold text-white mb-4">Performance by Topic</p>
      <ResponsiveContainer width="100%" height={300}>
        <RadarChart data={data}>
          <PolarGrid stroke="#2A2D3A" />
          <PolarAngleAxis
            dataKey="topic"
            tick={{ fill: '#9CA3AF', fontSize: 12 }}
          />
          <Radar
            dataKey="score"
            stroke="#7C3AED"
            fill="#7C3AED"
            fillOpacity={0.3}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  )
}
