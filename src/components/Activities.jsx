import { useLanguage } from '../context/LanguageContext'
import { BookOpen, Languages, Globe, Palette, Book, Sun, ArrowRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import TiltCard from './TiltCard'

const iconMap = [BookOpen, Languages, Globe, Palette, Book, Sun]
const arabicTexts = ['تِلَاوَة', 'اللُّغَة الفَرَنْسِيَّة', 'اللُّغَة الإِنْكِلِيزِيَّة', 'الفنُّون', 'المَكْتَبَة', 'الصَّيْف']
const cardColors = [
  { icon: 'linear-gradient(135deg, #1B4B8F, #2A6BC4)', text: '#1B4B8F' },
  { icon: 'linear-gradient(135deg, #C41E3A, #E8365A)', text: '#C41E3A' },
  { icon: 'linear-gradient(135deg, #E8872A, #F5A623)', text: '#E8872A' },
  { icon: 'linear-gradient(135deg, #2E8B57, #3DAF72)', text: '#2E8B57' },
  { icon: 'linear-gradient(135deg, #D4A843, #E8C66A)', text: '#D4A843' },
  { icon: 'linear-gradient(135deg, #0F2D5B, #1B4B8F)', text: '#0F2D5B' },
]
const activityKeys = ['quran', 'french', 'english', 'paint', 'book', 'summer']

const Activities = () => {
  const { t, isArabic } = useLanguage()

  return (
    <section id="activites" className={`py-20 sm:py-24 md:py-32 lg:py-36 px-5 sm:px-6 relative overflow-hidden ${isArabic ? 'rtl' : ''}`} style={{ background: 'var(--bg-warm)' }}>
      <div className="absolute inset-0 bg-pattern-islamic" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14 sm:mb-16 md:mb-20 lg:mb-28">
            <span className="inline-block text-[10px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.35em] uppercase mb-4 sm:mb-6 px-4 sm:px-5 py-2 sm:py-2.5 glass-blue rounded-full" style={{ color: 'var(--blue)' }}>
              {t.activities.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 tracking-tight font-display" style={{ color: 'var(--blue-deep)' }}>
              {t.activities.title}
            </h2>
            <div className="w-12 sm:w-16 h-0.5 mx-auto mb-6 sm:mb-8 rounded-full" style={{ background: 'linear-gradient(90deg, var(--blue), var(--red), var(--orange), var(--green))' }} />
            <p className="text-gray-500 max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-balance">
              {t.activities.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {activityKeys.map((key, index) => {
            const Icon = iconMap[index]
            const activity = t.activities[key]
            const c = cardColors[index]
            return (
              <ScrollReveal key={index} delay={index * 100}>
                <TiltCard>
                  <div className="group card-premium p-5 sm:p-6 md:p-7 lg:p-9 h-full">
                    <div className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: `radial-gradient(circle at 30% 30%, ${c.text}08, transparent 70%)` }} />
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-5 sm:mb-6 md:mb-7">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg"
                          style={{ background: c.icon, boxShadow: `0 8px 25px ${c.text}25` }}>
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" strokeWidth={1.5} />
                        </div>
                        <span className="font-arabic text-sm sm:text-base opacity-30">{arabicTexts[index]}</span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold mb-2 sm:mb-3" style={{ color: '#1a1a1a' }}>{activity.title}</h3>
                      <p className="text-gray-500 leading-relaxed text-xs sm:text-sm mb-4 sm:mb-5 md:mb-6">{activity.desc}</p>
                      <div className="grid grid-cols-2 gap-1.5 sm:gap-2 mb-4 sm:mb-5 md:mb-6">
                        {activity.features.map((f, i) => (
                          <div key={i} className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-gray-400">
                            <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: `${c.text}80` }} />
                            {f}
                          </div>
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-3 group-hover:translate-y-0 cursor-pointer"
                        style={{ color: c.text }}>
                        {t.activities.learn}
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                      </span>
                    </div>
                  </div>
                </TiltCard>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Activities
