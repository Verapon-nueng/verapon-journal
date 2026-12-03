import { Footer } from '@/components/Footer'
import { HeroSection } from '@/components/HeroSection'
import { NavBar } from '@/components/NavBar'

function App() {
  return (
    <div className="flex min-h-svh flex-col bg-stone-50">
      <NavBar />
      <main className="flex-1">
        <HeroSection />
      </main>
      <Footer />
    </div>
  )
}

export default App
