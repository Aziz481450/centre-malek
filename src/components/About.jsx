import { useLanguage } from '../context/LanguageContext'
import { BookOpen, Languages, Globe, Palette, Book, Sun, ArrowRight } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import TiltCard from './TiltCard'
import TextReveal from './TextReveal'

const iconMap = [BookOpen, Languages, Globe, Palette, Book, Sun]
const arabicTexts = ['القُرْآن', 'العربية', 'الإنجليزية', 'الرَّسْم', 'القِرَاءَة', 'الصَّيْف']
const cardColors = [
  { bg: 'rgba(27,75,143,0.06)', icon: 'linear-gradient(135deg, #1B4B8F, #2A6BC4)', text: '#1B4B8F', hover: 'rgba(27,75,143,0.1)' },
  { bg: 'rgba(196,30,58,0.06)', icon: 'linear-gradient(135deg, #C41E3A, #E8365A)', text: '#C41E3A', hover: 'rgba(196,30,58,0.1)' },
  { bg: 'rgba(232,135,42,0.06)', icon: 'linear-gradient(135deg, #E8872A, #F5A623)', text: '#E8872A', hover: 'rgba(232,135,42,0.1)' },
  { bg: 'rgba(46,139,87,0.06)', icon: 'linear-gradient(135deg, #2E8B57, #3DAF72)', text: '#2E8B57', hover: 'rgba(46,139,87,0.1)' },
  { bg: 'rgba(212,168,67,0.06)', icon: 'linear-gradient(135deg, #D4A843, #E8C66A)', text: '#D4A843', hover: 'rgba(212,168,67,0.1)' },
  { bg: 'rgba(27,75,143,0.06)', icon: 'linear-gradient(135deg, #0F2D5B, #1B4B8F)', text: '#0F2D5B', hover: 'rgba(27,75,143,0.1)' },
]

const About = () => {
  const { t, isArabic } = useLanguage()

  return (
    <section id="apropos" className={`py-20 sm:py-24 md:py-32 lg:py-36 px-5 sm:px-6 relative overflow-hidden ${isArabic ? 'rtl' : ''}`} style={{ background: 'var(--bg)' }}>
      <div className="absolute inset-0 bg-pattern-mesh" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14 sm:mb-16 md:mb-20 lg:mb-28">
            <span className="inline-block text-[10px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.35em] uppercase mb-4 sm:mb-6 px-4 sm:px-5 py-2 sm:py-2.5 glass-blue rounded-full" style={{ color: 'var(--blue)' }}>
              {t.about.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 tracking-tight font-display" style={{ color: 'var(--blue-deep)' }}>
              <TextReveal text={t.about.title} delay={200} />
            </h2>
            <div className="w-12 sm:w-16 h-0.5 mx-auto mb-6 sm:mb-8 rounded-full" style={{ background: 'linear-gradient(90deg, var(--blue), var(--red), var(--orange), var(--green))' }} />
            <p className="text-gray-500 max-w-3xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed px-2 text-balance">
              {t.about.description}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
          {t.about.features.map((feature, index) => {
            const Icon = iconMap[index]
            const c = cardColors[index]
            return (
              <ScrollReveal key={index} delay={index * 100}>
                <TiltCard>
                  <div className="group card-premium p-5 sm:p-6 md:p-7 lg:p-9 h-full">
                    <div className="absolute inset-0 rounded-[24px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{ background: `radial-gradient(circle at 30% 30%, ${c.hover}, transparent 70%)` }} />
                    <div className="relative z-10">
                      <div className="flex items-start justify-between mb-5 sm:mb-6 md:mb-7">
                        <div className="w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg"
                          style={{ background: c.icon, boxShadow: `0 8px 25px ${c.text}25` }}>
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" strokeWidth={1.5} />
                        </div>
                        <span className="font-arabic text-sm sm:text-base opacity-30 group-hover:opacity-50 transition-opacity" style={{ color: c.text }}>
                          {arabicTexts[index]}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold mb-2 sm:mb-3 transition-colors duration-300" style={{ color: '#1a1a1a' }}>
                        {feature.title}
                      </h3>
                      <p className="text-gray-500 leading-relaxed text-xs sm:text-sm">{feature.desc}</p>
                      <div className="mt-4 sm:mt-5 md:mt-6 flex items-center gap-2 text-xs sm:text-sm font-semibold opacity-0 group-hover:opacity-100 transition-all duration-400 translate-y-3 group-hover:translate-y-0"
                        style={{ color: c.text }}>
                        <span>{isArabic ? 'اكتشف' : 'En savoir plus'}</span>
                        <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                      </div>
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

export default About
