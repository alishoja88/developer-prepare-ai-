'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Braces } from 'lucide-react'

const MESSAGES = [
  'Analyzing your profile...',
  'Generating tailored questions...',
  'Preparing your interview session...',
  'Almost ready...',
]

export default function SessionLoadingScreen() {
  const [msgIndex, setMsgIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const msgTimer = setInterval(() => {
      setMsgIndex((i) => (i + 1) % MESSAGES.length)
    }, 1500)
    return () => clearInterval(msgTimer)
  }, [])

  useEffect(() => {
    const start = Date.now()
    const tick = setInterval(() => {
      const elapsed = Date.now() - start
      setProgress(Math.min(90, (elapsed / 3000) * 90))
    }, 50)
    return () => clearInterval(tick)
  }, [])

  return (
    <div className="min-h-screen bg-bg-base flex flex-col items-center justify-center gap-6 px-4">
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center"
      >
        <Braces className="w-7 h-7 text-primary" />
      </motion.div>

      <div className="w-64 h-1.5 bg-bg-card rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-primary rounded-full"
          animate={{ width: `${progress}%` }}
          transition={{ ease: 'easeOut' }}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={msgIndex}
          className="text-text-secondary text-sm"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
        >
          {MESSAGES[msgIndex]}
        </motion.p>
      </AnimatePresence>

      <p className="text-text-muted text-xs mt-4 max-w-xs text-center">
        💡 Tip: Take your time. Quality matters more than speed.
      </p>
    </div>
  )
}
