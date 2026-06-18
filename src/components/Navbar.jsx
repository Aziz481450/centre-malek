import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { Menu, X, Phone } from 'lucide-react'
import LanguageSwitcher from './LanguageSwitcher'

const Navbar = () => {
  const { t, isArabic } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('accueil')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = ['accueil', 'apropos', 'activites', 'contact']
      for (const section of [...sections].reverse()) {
        const element = document.getElementById(section)
        if (element) {
          const rect = element.getBoundingClientRect()
          if (rect.top <= 200) { setActiveSection(section); break }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: t.nav.home, href: '#accueil', id: 'accueil' },
    { name: t.nav.about, href: '#apropos', id: 'apropos' },
    { name: t.nav.activities, href: '#activites', id: 'activites' },
    { name: t.nav.contact, href: '#contact', id: 'contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'py-2.5 sm:py-3' : 'py-3.5 sm:py-4 md:py-5'}`}>
      <div className={`absolute inset-0 transition-all duration-700 ${scrolled ? 'opacity-100' : 'opacity-0'}`}>
        <div className="absolute inset-0 bg-white/80 backdrop-blur-3xl saturate-200" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#1B4B8F]/15 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-5 lg:px-8 relative z-10">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2 sm:gap-3 group">
            <div className="relative">
              <div className="absolute -inset-1.5 sm:-inset-2 bg-gradient-to-r from-[#1B4B8F] via-[#C41E3A] to-[#E8872A] rounded-full opacity-0 group-hover:opacity-20 blur-lg transition-all duration-500" />
              <div className="relative w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 rounded-full overflow-hidden border border-[#1B4B8F]/15 group-hover:border-[#1B4B8F]/30 transition-all duration-500 shadow-md">
                <img src="/malekcentre.jpeg" alt="Malek Centre" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="hidden sm:block">
              <span className="text-base sm:text-lg font-black tracking-tight" style={{ color: 'var(--blue-deep)' }}>Malek</span>
              <span className="block text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] sm:tracking-[0.25em] uppercase -mt-0.5" style={{ color: 'var(--blue)', opacity: 0.5 }}>Centre</span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1 glass-premium rounded-full px-1.5 sm:px-2 py-1 sm:py-1.5">
            {navLinks.map((link) => (
              <a key={link.id} href={link.href}
                className={`relative px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                  activeSection === link.id ? 'text-white' : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {activeSection === link.id && (
                  <span className="absolute inset-0 rounded-full" style={{ background: 'linear-gradient(135deg, var(--blue), var(--blue-light))', boxShadow: '0 4px 15px rgba(27,75,143,0.3)' }} />
                )}
                <span className="relative z-10">{link.name}</span>
              </a>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3 sm:gap-4">
            <LanguageSwitcher />
            <a href="#contact" className="group btn-blue px-5 sm:px-6 md:px-7 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm tracking-wider">
              <span className="relative z-10 flex items-center gap-2">
                {t.nav.cta}
                <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </span>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 lg:hidden">
            <LanguageSwitcher />
            <button onClick={() => setIsOpen(!isOpen)}
              className="w-10 h-10 sm:w-11 sm:h-11 flex items-center justify-center rounded-xl glass-premium"
              aria-label="Menu"
            >
              {isOpen ? <X className="w-5 h-5" style={{ color: 'var(--blue-deep)' }} /> : <Menu className="w-5 h-5" style={{ color: 'var(--blue-deep)' }} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 mt-2 px-4 sm:px-5">
          <div className="glass-premium rounded-2xl p-3 sm:p-4 shadow-xl shadow-black/5">
            <div className={`space-y-0.5 sm:space-y-1 ${isArabic ? 'rtl' : ''}`}>
              {navLinks.map((link) => (
                <a key={link.id} href={link.href} onClick={() => setIsOpen(false)}
                  className={`block py-2.5 sm:py-3 px-4 sm:px-5 rounded-xl text-sm sm:text-base font-medium transition-all duration-300 ${
                    activeSection === link.id
                      ? 'text-white'
                      : 'text-gray-500 hover:text-gray-800 hover:bg-gray-50'
                  }`}
                  style={activeSection === link.id ? { background: 'linear-gradient(135deg, var(--blue), var(--blue-light))' } : {}}
                >
                  {link.name}
                </a>
              ))}
              <a href="https://wa.me/21354723906" target="_blank" rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="block mt-2 sm:mt-3 bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white px-5 sm:px-6 py-3 sm:py-3.5 rounded-xl text-center font-bold text-sm shadow-lg shadow-[#25D366]/20"
              >
                WhatsApp: 54 723 906
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
