'use client'

import { motion } from 'framer-motion'
import { Lightbulb } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism'

interface ModelAnswerProps {
  modelAnswer: string
  question: string
}

export default function ModelAnswer({ modelAnswer, question }: ModelAnswerProps) {
  return (
    <motion.div
      className="bg-bg-card border border-border rounded-2xl p-6"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="flex items-center gap-2">
        <Lightbulb className="w-5 h-5 text-primary" />
        <span className="text-primary font-semibold">Model Answer</span>
      </div>

      <p className="mt-3 text-text-muted text-sm italic">Q: {question}</p>

      <div className="mt-4 bg-bg-input rounded-xl p-4 border-l-4 border-primary prose prose-invert prose-sm max-w-none
        [&_pre]:p-0! [&_pre]:m-0! [&_pre]:bg-transparent!
        [&_p]:text-white [&_li]:text-white [&_strong]:text-white
        [&_code]:text-primary [&_p]:leading-relaxed">
        <ReactMarkdown
          components={{
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            code({ inline, className, children, ...props }: any) {
              const match = /language-(\w+)/.exec(className || '')
              return !inline && match ? (
                <SyntaxHighlighter
                  style={oneDark}
                  language={match[1]}
                  PreTag="div"
                  customStyle={{ borderRadius: '0.5rem', fontSize: '0.8rem', margin: '0.5rem 0' }}
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              ) : (
                <code className="bg-primary/20 text-primary px-1.5 py-0.5 rounded text-xs font-mono" {...props}>
                  {children}
                </code>
              )
            },
          }}
        >
          {modelAnswer}
        </ReactMarkdown>
      </div>
    </motion.div>
  )
}
