'use client'

import { motion } from 'framer-motion'
import { SlidersHorizontal, History, BarChart2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Step {
  num: string
  icon: LucideIcon
  title: string
  desc: string
}

const steps: Step[] = [
  {
    num: '01',
    icon: SlidersHorizontal,
    title: 'Configure',
    desc: 'Pick your role, level, and the topics you want to sharpen.',
  },
  {
    num: '02',
    icon: History,
    title: 'Answer',
    desc: 'Respond to realistic AI questions with a timed interview flow.',
  },
  {
    num: '03',
    icon: BarChart2,
    title: 'Improve',
    desc: 'Get scores, feedback, and practical tips tailored to your level.',
  },
]

export default function HowItWorks() {
  return (
    <section className="mx-auto max-w-5xl px-6 pb-16">
      <div className="text-center mb-10">
        <p className="text-xs tracking-widest text-text-muted uppercase mb-3">Workflow</p>
        <h2 className="text-4xl font-bold text-white">How it works</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            className="bg-bg-card border border-border rounded-2xl p-6 flex flex-col gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 * i }}
          >
            <div className="flex items-start justify-between">
              <span className="text-3xl font-bold text-primary">{step.num}</span>
              <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-bg-input border border-border">
                <step.icon className="w-4 h-4 text-text-secondary" />
              </div>
            </div>
            <div>
              <p className="font-semibold text-white mb-2">{step.title}</p>
              <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
