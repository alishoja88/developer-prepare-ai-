'use client'

import dynamic from 'next/dynamic'

const SetupCard = dynamic(() => import('./SetupCard'), { ssr: false })

export default function SetupCardClient() {
  return <SetupCard />
}
