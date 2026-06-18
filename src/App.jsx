import { useEffect, useState } from 'react'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Activities from './components/Activities'
import GameSection from './components/GameSection'

import Contact from './components/Contact'
import Footer from './components/Footer'
import CursorFollower from './components/CursorFollower'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-[#FAFAFA] flex items-center justify-center z-[9999]">
        <div className="text-center">
          <div className="relative mb-8">
            <div className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] to-[#F4D03F] rounded-full blur-3xl opacity-40 animate-pulse" />
            <img
              src="/malekcentre.jpeg"
              alt="Malek Centre"
              className="relative w-24 h-24 md:w-28 md:h-28 mx-auto object-contain rounded-full border-2 border-[#D4AF37]/30 animate-bounce shadow-xl"
            />
          </div>
          <div className="flex items-center gap-2 justify-center">
            <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2 h-2 bg-[#D4AF37] rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-[#FAFAFA]">
        <CursorFollower />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Activities />
          <GameSection />
          <Contact />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  )
}

export default App
