import { useLanguage } from '../context/LanguageContext'
import { Phone, MapPin, Clock } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import MagneticButton from './MagneticButton'

const FacebookIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const Footer = () => {
  const { t, isArabic } = useLanguage()

  const quickLinks = [
    { name: t.nav.home, href: '#accueil' },
    { name: t.nav.about, href: '#apropos' },
    { name: t.nav.activities, href: '#activites' },
    { name: t.nav.contact, href: '#contact' },
  ]

  const activities = [
    t.activities.quran.title,
    t.activities.french.title,
    t.activities.english.title,
    t.activities.paint.title,
    t.activities.book.title,
    t.activities.summer.title,
  ]

  return (
    <footer className={`relative overflow-hidden ${isArabic ? 'rtl' : ''}`} style={{ background: 'linear-gradient(180deg, #0D1B2A 0%, #0A1628 100%)' }}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -bottom-40 -left-40 w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-full blur-[120px] sm:blur-[150px]"
          style={{ background: 'radial-gradient(circle, rgba(27,75,143,0.08), transparent)' }} />
        <div className="absolute top-0 right-0 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] rounded-full blur-[100px] sm:blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(196,30,58,0.04), transparent)' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="py-12 sm:py-14 md:py-16 lg:py-20 px-5 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10 md:gap-12">
            <ScrollReveal>
              <div className="sm:col-span-2 lg:col-span-1">
                <a href="#" className="flex items-center gap-3 mb-5 sm:mb-6 md:mb-7 group">
                  <div className="relative">
                    <div className="absolute -inset-1.5 rounded-full opacity-0 group-hover:opacity-30 blur transition-all duration-500"
                      style={{ background: 'linear-gradient(135deg, #1B4B8F, #C41E3A)' }} />
                    <div className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-white/10 group-hover:border-white/20 transition-colors duration-500">
                      <img src="/malekcentre.jpeg" alt="Malek Centre" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div>
                    <span className="text-base sm:text-lg font-black text-white tracking-tight">Malek</span>
                    <span className="block text-[9px] sm:text-[10px] font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase -mt-0.5" style={{ color: 'rgba(27,75,143,0.6)' }}>Centre</span>
                  </div>
                </a>
                <p className="text-xs sm:text-sm leading-relaxed mb-5 sm:mb-6 md:mb-7" style={{ color: 'rgba(255,255,255,0.35)' }}>
                  {t.footer.desc}
                </p>
                <div className="flex gap-2.5 sm:gap-3">
                  <MagneticButton>
                    <a href="https://www.facebook.com/malek.benmessaoud.129" target="_blank" rel="noopener noreferrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-lg sm:rounded-xl flex items-center justify-center transition-all duration-300 border"
                      style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.06)' }}
                      aria-label="Facebook">
                      <FacebookIcon className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: 'rgba(255,255,255,0.35)' }} />
                    </a>
                  </MagneticButton>
                  <MagneticButton>
                    <a href="https://wa.me/21354723906" target="_blank" rel="noopener noreferrer"
                      className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-lg sm:rounded-xl flex items-center justify-center transition-all duration-300 border"
                      style={{ background: 'rgba(255,255,255,0.04)', borderColor: 'rgba(255,255,255,0.06)' }}
                      aria-label="WhatsApp">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5" style={{ color: 'rgba(255,255,255,0.35)' }} />
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <div>
                <h4 className="font-bold mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm tracking-wider uppercase" style={{ color: 'rgba(255,255,255,0.7)' }}>{t.footer.quickLinks}</h4>
                <ul className="space-y-2.5 sm:space-y-3">
                  {quickLinks.map((link) => (
                    <li key={link.name}>
                      <a href={link.href} className="text-xs sm:text-sm hover:text-white transition-colors duration-300 flex items-center gap-2.5 sm:gap-3 group"
                        style={{ color: 'rgba(255,255,255,0.3)' }}>
                        <span className="w-1 h-1 rounded-full group-hover:scale-150 transition-all duration-300"
                          style={{ background: 'rgba(27,75,143,0.4)' }} />
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <div>
                <h4 className="font-bold mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm tracking-wider uppercase" style={{ color: 'rgba(255,255,255,0.7)' }}>{t.footer.activities}</h4>
                <ul className="space-y-2 sm:space-y-2.5">
                  {activities.map((activity) => (
                    <li key={activity} className="text-xs sm:text-sm flex items-center gap-2 sm:gap-2.5" style={{ color: 'rgba(255,255,255,0.3)' }}>
                      <div className="w-1 h-1 rounded-full flex-shrink-0" style={{ background: 'rgba(27,75,143,0.3)' }} />
                      {activity}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <div>
                <h4 className="font-bold mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm tracking-wider uppercase" style={{ color: 'rgba(255,255,255,0.7)' }}>{t.footer.contact}</h4>
                <div className="space-y-3 sm:space-y-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-2.5 sm:gap-3" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0 mt-0.5" style={{ color: 'rgba(27,75,143,0.5)' }} />
                    <span>{t.contact.addressValue}</span>
                  </div>
                  <div className="flex items-center gap-2.5 sm:gap-3">
                    <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" style={{ color: 'rgba(27,75,143,0.5)' }} />
                    <a href="https://wa.me/21354723906" target="_blank" rel="noopener noreferrer"
                      className="font-semibold hover:underline text-xs sm:text-sm" style={{ color: '#2A6BC4' }}>
                      54 723 906
                    </a>
                  </div>
                  <div className="flex items-center gap-2.5 sm:gap-3" style={{ color: 'rgba(255,255,255,0.3)' }}>
                    <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" style={{ color: 'rgba(27,75,143,0.5)' }} />
                    <span>{t.contact.hoursValue}</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>

        <div className="py-5 sm:py-6 px-5 sm:px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <p className="text-[10px] sm:text-xs text-center sm:text-left" style={{ color: 'rgba(255,255,255,0.2)' }}>
              {t.footer.copyright}
            </p>
            <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs" style={{ color: 'rgba(255,255,255,0.2)' }}>
              <span className="font-arabic" style={{ color: 'rgba(27,75,143,0.4)' }}>&#xFD3F;</span>
              <span>{t.footer.made}</span>
              <span className="font-arabic" style={{ color: 'rgba(27,75,143,0.4)' }}>&#xFD3E;</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
