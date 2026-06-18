import { useLanguage } from '../context/LanguageContext'
import { Phone, MapPin, Clock, ExternalLink, Send, BookOpen } from 'lucide-react'
import ScrollReveal from './ScrollReveal'

const FacebookIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
)

const Contact = () => {
  const { t, isArabic } = useLanguage()

  const contactInfo = [
    { icon: Phone, title: t.contact.phone, value: '54 723 906', link: 'https://wa.me/21354723906', gradient: 'linear-gradient(135deg, #25D366, #128C7E)', shadow: '#25D366' },
    { icon: FacebookIcon, title: t.contact.facebook, value: t.contact.facebookLink, link: 'https://www.facebook.com/malek.benmessaoud.129', gradient: 'linear-gradient(135deg, #1877F2, #0D65D9)', shadow: '#1877F2' },
    { icon: MapPin, title: t.contact.address, value: t.contact.addressValue, gradient: 'linear-gradient(135deg, #1B4B8F, #2A6BC4)', shadow: '#1B4B8F' },
    { icon: Clock, title: t.contact.hours, value: t.contact.hoursValue, gradient: 'linear-gradient(135deg, #E8872A, #F5A623)', shadow: '#E8872A' },
  ]

  return (
    <section id="contact" className={`py-20 sm:py-24 md:py-32 lg:py-36 px-5 sm:px-6 relative overflow-hidden ${isArabic ? 'rtl' : ''}`} style={{ background: 'var(--bg-warm)' }}>
      <div className="absolute inset-0 bg-pattern-mesh" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-14 sm:mb-16 md:mb-20 lg:mb-28">
            <span className="inline-block text-[10px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.35em] uppercase mb-4 sm:mb-6 px-4 sm:px-5 py-2 sm:py-2.5 glass-blue rounded-full" style={{ color: 'var(--blue)' }}>
              {t.contact.badge}
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-4 sm:mb-6 tracking-tight font-display" style={{ color: 'var(--blue-deep)' }}>
              {t.contact.title}
            </h2>
            <div className="w-12 sm:w-16 h-0.5 mx-auto rounded-full" style={{ background: 'linear-gradient(90deg, var(--blue), var(--red), var(--orange), var(--green))' }} />
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 lg:gap-14">
          <ScrollReveal direction="left">
            <div className="relative">
              <div className="absolute -inset-2 rounded-[28px] sm:rounded-[32px] blur-xl sm:blur-2xl opacity-20 sm:opacity-30"
                style={{ background: 'linear-gradient(135deg, rgba(27,75,143,0.1), rgba(196,30,58,0.05))' }} />
              <div className="relative card-premium p-6 sm:p-7 md:p-8 lg:p-10">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-6 sm:mb-7 md:mb-8 font-display" style={{ color: 'var(--blue-deep)' }}>{t.contact.formTitle}</h3>
                <form className="space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                    <input type="text" placeholder={t.contact.name}
                      className="w-full bg-white border border-gray-100 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 md:py-4 text-sm placeholder-gray-400 focus:outline-none focus:border-[#1B4B8F]/30 focus:ring-4 focus:ring-[#1B4B8F]/5 transition-all duration-300" />
                    <input type="email" placeholder={t.contact.email}
                      className="w-full bg-white border border-gray-100 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 md:py-4 text-sm placeholder-gray-400 focus:outline-none focus:border-[#1B4B8F]/30 focus:ring-4 focus:ring-[#1B4B8F]/5 transition-all duration-300" />
                  </div>
                  <select className="w-full bg-white border border-gray-100 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 md:py-4 text-gray-400 focus:outline-none focus:border-[#1B4B8F]/30 focus:ring-4 focus:ring-[#1B4B8F]/5 transition-all duration-300 appearance-none text-sm">
                    <option value="">{t.contact.subject}</option>
                    <option value="quran">{t.activities.quran.title}</option>
                    <option value="francais">{t.activities.french.title}</option>
                    <option value="anglais">{t.activities.english.title}</option>
                    <option value="peinture">{t.activities.paint.title}</option>
                    <option value="lecture">{t.activities.book.title}</option>
                    <option value="ete">{t.activities.summer.title}</option>
                  </select>
                  <textarea rows={4} placeholder={t.contact.message}
                    className="w-full bg-white border border-gray-100 rounded-xl sm:rounded-2xl px-4 sm:px-5 py-3 sm:py-3.5 md:py-4 text-sm placeholder-gray-400 focus:outline-none focus:border-[#1B4B8F]/30 focus:ring-4 focus:ring-[#1B4B8F]/5 transition-all duration-300 resize-none" />
                  <button type="submit" className="w-full group btn-blue py-3.5 sm:py-4 rounded-xl sm:rounded-2xl text-sm tracking-wider">
                    <span className="relative z-10 flex items-center justify-center gap-2 sm:gap-3">
                      {t.contact.send}
                      <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <div className="space-y-3 sm:space-y-4 md:space-y-5">
              {contactInfo.map((info, index) => {
                const Icon = info.icon
                return (
                  <div key={index} className="group">
                    <div className="relative card-premium p-4 sm:p-5 md:p-6 lg:p-7 flex items-center gap-3 sm:gap-4 md:gap-5 group-hover:border-[#1B4B8F]/10 transition-all duration-400">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl flex items-center justify-center flex-shrink-0 text-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg"
                        style={{ background: info.gradient, boxShadow: `0 8px 25px ${info.shadow}25` }}>
                        <Icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-xs sm:text-sm md:text-base mb-0.5" style={{ color: '#1a1a1a' }}>{info.title}</h4>
                        {info.link ? (
                          <a href={info.link} target="_blank" rel="noopener noreferrer" className="text-xs sm:text-sm font-semibold hover:underline truncate block" style={{ color: 'var(--blue)' }}>
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-gray-400 text-xs sm:text-sm">{info.value}</p>
                        )}
                      </div>
                      {info.link && <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-300 group-hover:text-[#1B4B8F] transition-colors flex-shrink-0" />}
                    </div>
                  </div>
                )
              })}

              <div className="relative mt-6 sm:mt-7 md:mt-8">
                <div className="absolute -inset-2 rounded-[28px] sm:rounded-[32px] blur-xl sm:blur-2xl opacity-20"
                  style={{ background: 'linear-gradient(135deg, rgba(27,75,143,0.1), rgba(46,139,87,0.08))' }} />
                <div className="relative rounded-[24px] sm:rounded-[28px] p-6 sm:p-7 md:p-8 text-center border" style={{ background: 'rgba(27,75,143,0.03)', borderColor: 'rgba(27,75,143,0.08)' }}>
                  <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 mx-auto mb-4 sm:mb-5" style={{ color: 'var(--blue)', opacity: 0.4 }}>
                    <BookOpen className="w-full h-full" strokeWidth={1.5} />
                  </div>
                  <p className="font-bold text-base sm:text-lg mb-1.5 sm:mb-2 font-display" style={{ color: 'var(--blue-deep)' }}>{t.contact.ctaTitle}</p>
                  <p className="text-gray-400 text-xs sm:text-sm mb-5 sm:mb-6 md:mb-7">{t.contact.ctaDesc}</p>
                  <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
                    <a href="https://wa.me/21354723906" target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 sm:gap-3 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white px-6 sm:px-8 py-3 sm:py-3.5 md:py-4 rounded-full font-bold text-xs sm:text-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-0.5"
                      style={{ boxShadow: '0 4px 20px rgba(37,211,102,0.25)' }}>
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                      WhatsApp: 54 723 906
                    </a>
                    <a href="https://www.facebook.com/malek.benmessaoud.129" target="_blank" rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 sm:gap-3 bg-gradient-to-r from-[#1877F2] to-[#0D65D9] text-white px-6 sm:px-8 py-3 sm:py-3.5 md:py-4 rounded-full font-bold text-xs sm:text-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-0.5"
                      style={{ boxShadow: '0 4px 20px rgba(24,119,242,0.25)' }}>
                      <FacebookIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                      Facebook
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export default Contact
