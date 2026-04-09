import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  title: 'DevPrep AI — Frontend Interview Coach',
  description: 'Practice frontend interviews with AI.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`
        ${inter.variable}
        ${jetbrainsMono.variable}
        font-sans bg-[#0F1117] text-white antialiased
      `}>
        {children}
      </body>
    </html>
  )
}
