'use client'

import { motion } from 'framer-motion'
import { Bot } from 'lucide-react'
import { cn } from '@/lib/utils'

const scrollToSetup = () => {
  document.getElementById('setup-card')?.scrollIntoView({ behavior: 'smooth' })
}

export default function HeroSection() {
  return (
    <section className="pt-40 pb-24 text-center px-6 max-w-5xl mx-auto">
      <div className="inline-flex items-center gap-2 bg-bg-card border border-border rounded-full px-4 py-1.5 text-xs text-text-secondary">
        <Bot className="w-3 h-3 text-primary" />
        Powered by GPT-4
      </div>

      <motion.h1
        className="mt-8 text-6xl md:text-7xl font-bold text-white leading-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Ace your next
        <br />
        frontend interview
      </motion.h1>

      <motion.p
        className="mt-6 text-text-secondary text-xl max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Practice with AI-powered mock interviews. Get instant feedback, scores,
        and tips tailored to your level.
      </motion.p>

      <motion.div
        className="mt-8 flex gap-3 justify-center"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <button
          onClick={scrollToSetup}
          className={cn(
            'bg-primary text-white px-8 py-3 rounded-full font-medium',
            'hover:bg-primary-hover transition-colors'
          )}
        >
          Start Practice →
        </button>
        <button
          onClick={scrollToSetup}
          className={cn(
            'border border-border text-white px-8 py-3 rounded-full',
            'hover:bg-bg-card transition-colors'
          )}
        >
          See how it works
        </button>
      </motion.div>
    </section>
  )
}
