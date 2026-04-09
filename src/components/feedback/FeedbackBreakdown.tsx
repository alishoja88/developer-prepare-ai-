'use client'

import { motion } from 'framer-motion'
import { CheckCircle, AlertCircle } from 'lucide-react'

interface FeedbackBreakdownProps {
  strengths: string[]
  improvements: string[]
}

const stagger = {
  animate: { transition: { staggerChildren: 0.1 } },
}
const item = {
  initial: { opacity: 0, x: -8 },
  animate: { opacity: 1, x: 0 },
}

function FeedbackList({ items, dot }: { items: string[]; dot: string }) {
  return (
    <motion.ul variants={stagger} initial="initial" animate="animate" className="mt-4 space-y-3">
      {items.map((text, i) => (
        <motion.li key={i} variants={item} className="flex items-start gap-2.5">
          <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${dot}`} />
          <span className="text-white text-sm leading-relaxed">{text}</span>
        </motion.li>
      ))}
    </motion.ul>
  )
}

export default function FeedbackBreakdown({ strengths, improvements }: FeedbackBreakdownProps) {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-5 h-5 text-success" />
          <span className="text-success font-semibold">What you got right</span>
        </div>
        <FeedbackList items={strengths} dot="bg-success" />
      </div>

      <div className="bg-bg-card border border-border rounded-2xl p-6">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-danger" />
          <span className="text-danger font-semibold">What was missing</span>
        </div>
        <FeedbackList items={improvements} dot="bg-danger" />
      </div>
    </div>
  )
}
