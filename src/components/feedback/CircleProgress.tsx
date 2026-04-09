'use client'

import { motion } from 'framer-motion'

interface CircleProgressProps {
  score: number
}

const RADIUS = 45
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function CircleProgress({ score }: CircleProgressProps) {
  const offset = CIRCUMFERENCE - (score / 10) * CIRCUMFERENCE

  return (
    <div className="relative w-[120px] h-[120px] flex items-center justify-center">
      <svg width="120" height="120" className="-rotate-90">
        <circle
          cx="60" cy="60" r={RADIUS}
          fill="none" stroke="#2A2D3A" strokeWidth="8"
        />
        <motion.circle
          cx="60" cy="60" r={RADIUS}
          fill="none" stroke="#7C3AED" strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          initial={{ strokeDashoffset: CIRCUMFERENCE }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-white font-bold text-xl">{score * 10}%</span>
        <span className="text-text-muted text-xs">Score</span>
      </div>
    </div>
  )
}
