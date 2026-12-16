import { ArticleSection } from '@/components/ArticleSection'
import { Footer } from '@/components/Footer'
import { HeroSection } from '@/components/HeroSection'
import { MountainBackground } from '@/components/ui/MountainBackground'
import { NavBar } from '@/components/NavBar'

function App() {
  return (
    <div className="relative isolate flex min-h-svh flex-col">
      <MountainBackground />
      <NavBar />
      <HeroSection />
      <ArticleSection />
      <Footer />
    </div>
  )
}

export default App
