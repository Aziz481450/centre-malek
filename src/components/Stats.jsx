import { useState, useEffect, useRef } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { BookOpen, Users, Trophy, Heart } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const AnimatedCounter = ({ value, suffix = '' }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.5 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return
    let start = 0
    const end = parseInt(value)
    const duration = 2000
    const increment = end / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= end) { setCount(end); clearInterval(timer) }
      else { setCount(Math.floor(start)) }
    }, 16)
    return () => clearInterval(timer)
  }, [isVisible, value])

  return <span ref={ref} className="tabular-nums">{count}{suffix}</span>
}

const Stats = () => {
  const { t, isArabic } = useLanguage()
  const iconMap = [BookOpen, Users, Trophy, Heart]
  const colors = ['#1B4B8F', '#C41E3A', '#2E8B57', '#E8872A']
  const statValues = [
    { value: '500', suffix: '+' },
    { value: '50', suffix: '+' },
    { value: '95', suffix: '%' },
    { value: '20', suffix: '+' },
  ]
  const statLabels = [t.stats.students, t.stats.teachers, t.stats.success, t.stats.experience]

  return (
    <section className={`py-20 sm:py-24 md:py-32 lg:py-36 px-5 sm:px-6 relative overflow-hidden ${isArabic ? 'rtl' : ''}`} style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 bg-pattern-dots" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14 sm:mb-16 md:mb-20 lg:mb-24">
            <span className="inline-block text-[10px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.35em] uppercase mb-4 sm:mb-6 px-4 sm:px-5 py-2 sm:py-2.5 glass-blue rounded-full" style={{ color: 'var(--blue)' }}>
              {t.stats.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black tracking-tight font-display" style={{ color: 'var(--blue-deep)' }}>
              {t.stats.title}
            </h2>
            <div className="w-12 sm:w-16 h-0.5 mx-auto mt-6 sm:mt-8 rounded-full" style={{ background: 'linear-gradient(90deg, var(--blue), var(--red), var(--orange), var(--green))' }} />
          </div>
        </ScrollReveal>

        <ScrollReveal delay={200}>
          <div className="relative">
            <div className="absolute -inset-2 sm:-inset-3 rounded-[28px] sm:rounded-[32px] blur-xl sm:blur-2xl opacity-20 sm:opacity-30"
              style={{ background: 'linear-gradient(135deg, rgba(27,75,143,0.12), rgba(196,30,58,0.08), rgba(46,139,87,0.08), rgba(232,135,42,0.1))' }} />
            
            <div className="relative card-premium p-6 sm:p-8 md:p-10 lg:p-14">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
                {iconMap.map((Icon, index) => (
                  <div key={index} className="group text-center relative">
                    {index < iconMap.length - 1 && (
                      <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 w-px h-16 lg:h-20"
                        style={{ background: `linear-gradient(to bottom, transparent, ${colors[index]}20, transparent)` }} />
                    )}
                    
                    <div className="w-10 h-10 sm:w-11 sm:h-11 md:w-12 md:h-12 mx-auto mb-3 sm:mb-4 md:mb-5 group-hover:scale-125 transition-all duration-500 rounded-xl flex items-center justify-center"
                      style={{ background: `${colors[index]}08` }}>
                      <Icon className="w-5 h-5 sm:w-5.5 sm:h-5.5 md:w-6 md:h-6 transition-colors duration-300"
                        style={{ color: `${colors[index]}60` }}
                        onMouseEnter={(e) => e.currentTarget.style.color = colors[index]}
                        onMouseLeave={(e) => e.currentTarget.style.color = `${colors[index]}60`}
                        strokeWidth={1.5} />
                    </div>
                    
                    <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-2 sm:mb-3" style={{
                      background: `linear-gradient(135deg, ${colors[index]}, ${colors[(index + 1) % 4]})`,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}>
                      <AnimatedCounter value={statValues[index].value} suffix={statValues[index].suffix} />
                    </div>
                    
                    <div className="text-gray-400 text-[10px] sm:text-xs md:text-sm font-medium tracking-wide uppercase">
                      {statLabels[index]}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}

export default Stats
