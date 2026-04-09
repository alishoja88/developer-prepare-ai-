import Navbar from '@/components/home/Navbar'
import HeroSection from '@/components/home/HeroSection'
import SetupCardClient from '@/components/home/SetupCardClient'
import HowItWorks from '@/components/home/HowItWorks'
import StatsRow from '@/components/home/StatsRow'

export default function Home() {
  return (
    <main className="min-h-screen bg-grid">
      <Navbar />
      <HeroSection />
      <SetupCardClient />
      <HowItWorks />
      <StatsRow />
    </main>
  )
}
