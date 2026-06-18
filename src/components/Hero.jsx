import { useEffect, useState, useCallback } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { ArrowRight, Phone } from 'lucide-react'
import IslamicParticles from './IslamicParticles'
import TextReveal from './TextReveal'
import QuranVerse from './QuranVerse'

const Hero = () => {
  const { t, isArabic } = useLanguage()
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  const [loaded, setLoaded] = useState(false)

  const onMove = useCallback((e) => {
    setMouse({
      x: (e.clientX / window.innerWidth - 0.5) * 20,
      y: (e.clientY / window.innerHeight - 0.5) * 20,
    })
  }, [])

  useEffect(() => {
    setLoaded(true)
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [onMove])

  const activities = [
    isArabic ? 'القرآن' : 'Quran',
    isArabic ? 'الفرنسية' : 'Français',
    isArabic ? 'الإنجليزية' : 'Anglais',
    isArabic ? 'الرسم' : 'Peinture',
    isArabic ? 'القراءة' : 'Lecture'
  ]

  const activityColors = ['#1B4B8F', '#C41E3A', '#E8872A', '#2E8B57', '#D4A843']

  return (
    <section id="accueil" className={`relative min-h-screen flex flex-col items-center justify-center overflow-hidden ${isArabic ? 'rtl' : ''}`} style={{ background: 'linear-gradient(180deg, var(--bg) 0%, var(--bg-warm) 100%)' }}>
      <IslamicParticles />

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[400px] h-[400px] md:w-[700px] md:h-[700px] lg:w-[1000px] lg:h-[1000px] rounded-full blur-[150px] md:blur-[200px] opacity-[0.04]"
          style={{
            background: 'radial-gradient(circle, var(--blue), transparent)',
            top: '-15%',
            left: '-10%',
            transform: `translate(${mouse.x * 0.8}px, ${mouse.y * 0.8}px)`,
            transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
          }}
        />
        <div className="absolute w-[350px] h-[350px] md:w-[600px] md:h-[600px] lg:w-[800px] lg:h-[800px] rounded-full blur-[120px] md:blur-[180px] opacity-[0.03]"
          style={{
            background: 'radial-gradient(circle, var(--red), transparent)',
            bottom: '-10%',
            right: '-5%',
            transform: `translate(${mouse.x * -0.5}px, ${mouse.y * -0.5}px)`,
            transition: 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
          }}
        />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div key={i}
            className="absolute border rounded-full hidden md:block"
            style={{
              width: `${280 + i * 140}px`,
              height: `${280 + i * 140}px`,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              animation: `spin-slow ${50 + i * 20}s linear infinite ${i % 2 ? 'reverse' : ''}`,
              borderColor: `rgba(27, 75, 143, ${0.04 - i * 0.01})`,
            }}
          />
        ))}
      </div>

      <div className={`relative z-10 text-center px-5 sm:px-6 max-w-5xl mx-auto pt-24 pb-8 md:pt-28 md:pb-12 ${isArabic ? 'rtl' : ''}`}>
        <div className={`mb-6 md:mb-8 transition-all duration-1000 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-2 sm:gap-3 glass-blue rounded-full px-4 sm:px-6 py-2.5 sm:py-3">
            <div className="relative">
              <div className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full" style={{ background: 'var(--blue)' }} />
              <div className="absolute inset-0 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full animate-ping opacity-40" style={{ background: 'var(--blue)' }} />
            </div>
            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase" style={{ color: 'var(--blue)' }}>
              {t.hero.badge}
            </span>
          </div>
        </div>

        <div className={`mb-6 md:mb-8 transition-all duration-1000 delay-200 ${loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
          <div className="relative inline-block group">
            <div className="absolute -inset-6 sm:-inset-8 rounded-full opacity-40 group-hover:opacity-70 transition-opacity duration-700 animate-glow"
              style={{ background: 'radial-gradient(circle, rgba(27,75,143,0.15), rgba(196,30,58,0.08), transparent)' }}
            />
            <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-44 lg:h-44 mx-auto islamic-border rounded-full p-1.5 sm:p-2 shadow-xl" style={{ boxShadow: '0 10px 40px rgba(27,75,143,0.1)' }}>
              <div className="w-full h-full rounded-full overflow-hidden p-0.5" style={{ background: 'var(--bg)' }}>
                <img src="/malekcentre.jpeg" alt="Malek Centre" className="w-full h-full object-cover rounded-full" />
              </div>
            </div>
            <div className="absolute -inset-4 sm:-inset-5 md:-inset-7 border rounded-full animate-spin-slow" style={{ borderColor: 'rgba(27,75,143,0.08)' }} />
            <div className="absolute -inset-7 sm:-inset-9 md:-inset-12 border rounded-full hidden sm:block" style={{ borderColor: 'rgba(27,75,143,0.04)', animation: 'spin-slow 50s linear infinite reverse' }} />
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full shadow-lg hidden sm:block"
                style={{
                  top: '50%',
                  left: '50%',
                  background: activityColors[i],
                  boxShadow: `0 0 10px ${activityColors[i]}40`,
                  animation: `${i % 2 ? 'orbit-reverse' : 'orbit'} ${22 + i * 7}s linear infinite`,
                  animationDelay: `${i * 2}s`,
                }}
              />
            ))}
          </div>
        </div>

        <div className="mb-4 md:mb-6">
          <h1 className="text-[3.5rem] sm:text-7xl md:text-8xl lg:text-[10rem] font-black leading-[0.85] tracking-tighter font-display">
            <span className="block gradient-text-logo">
              <TextReveal text={t.hero.title1} delay={400} />
            </span>
          </h1>
          <h2 className="text-[2.5rem] sm:text-5xl md:text-6xl lg:text-8xl font-bold mt-1 sm:mt-2">
            <span className="block gradient-text-blue font-display">
              <TextReveal text={t.hero.title2} delay={600} />
            </span>
          </h2>
        </div>

        <p className={`text-gray-500 text-sm sm:text-base md:text-lg lg:text-xl max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed text-balance transition-all duration-1000 delay-[800ms] px-2 ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          {t.hero.subtitle}
        </p>

        <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 md:gap-5 justify-center mb-10 md:mb-14 transition-all duration-1000 delay-[1000ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <a href="#activites" className="group btn-blue px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm tracking-wider">
            <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
              {t.hero.cta1}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
            </span>
          </a>
          <a href="#contact" className="btn-outline-blue px-8 sm:px-10 py-3.5 sm:py-4 rounded-full text-xs sm:text-sm tracking-wider">
            <span className="flex items-center justify-center gap-2 sm:gap-3">
              {t.hero.cta2}
              <Phone className="w-4 h-4" />
            </span>
          </a>
        </div>

        <div className={`flex flex-wrap items-center justify-center gap-x-4 sm:gap-x-6 md:gap-x-8 gap-y-2 sm:gap-y-3 transition-all duration-1000 delay-[1200ms] ${loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          {activities.map((item, i) => (
            <div key={i} className="flex items-center gap-1.5 sm:gap-2.5 text-gray-400 text-xs sm:text-sm group cursor-default">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{ background: `${activityColors[i]}10` }}>
                <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full transition-all duration-300 group-hover:scale-125" style={{ background: activityColors[i] }} />
              </div>
              <span className="group-hover:text-gray-700 transition-colors duration-300 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative z-10 w-full mt-4 md:mt-8">
        <QuranVerse />
      </div>

      <div className="absolute bottom-6 md:bottom-12 left-1/2 -translate-x-1/2 z-10">
        <a href="#apropos" className="flex flex-col items-center gap-2 sm:gap-3 transition-colors duration-300 group" style={{ color: 'rgba(27,75,143,0.3)' }}>
          <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-current rounded-full flex justify-center p-1 sm:p-1.5 group-hover:scale-110 transition-transform duration-300">
            <div className="w-0.5 h-1.5 sm:w-1 sm:h-2.5 bg-current rounded-full animate-bounce" />
          </div>
        </a>
      </div>
    </section>
  )
}

export default Hero
