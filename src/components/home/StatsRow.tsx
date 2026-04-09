'use client'

import { motion } from 'framer-motion'

const stats = [
  { value: '500+', label: 'Questions in bank' },
  { value: '5', label: 'Topics covered' },
  { value: 'GPT-4', label: 'Powered' },
]

export default function StatsRow() {
  return (
    <motion.section
      className="mx-auto max-w-5xl px-6 pb-24"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="bg-bg-card border border-border rounded-2xl px-8 py-10 grid grid-cols-3 divide-x divide-border">
        {stats.map((stat) => (
          <div key={stat.value} className="flex flex-col items-center gap-2 px-6">
            <span className="text-5xl font-bold text-white tracking-tight">{stat.value}</span>
            <span className="text-sm text-text-secondary">{stat.label}</span>
          </div>
        ))}
      </div>
    </motion.section>
  )
}
