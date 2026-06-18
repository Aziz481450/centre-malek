import { useState } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { Globe, ChevronDown } from 'lucide-react'

const languages = [
  { code: 'fr', name: 'Francais', flag: 'FR' },
  { code: 'en', name: 'English', flag: 'EN' },
  { code: 'ar', name: 'العربية', flag: 'AR' },
]

const LanguageSwitcher = () => {
  const { language, setLanguage } = useLanguage()
  const [isOpen, setIsOpen] = useState(false)

  const currentLang = languages.find((l) => l.code === language)

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-xl glass-premium hover:bg-white/80 transition-all duration-300 text-sm border border-gray-100 hover:border-[#1B4B8F]/15"
      >
        <Globe className="w-4 h-4" style={{ color: 'var(--blue)' }} />
        <span className="font-semibold text-xs" style={{ color: 'var(--blue-deep)' }}>{currentLang.flag}</span>
        <ChevronDown className={`w-3 h-3 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} style={{ color: 'var(--blue)', opacity: 0.5 }} />
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 top-full mt-2 w-40 glass-premium rounded-xl overflow-hidden shadow-xl shadow-black/5 z-50 border border-gray-100">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => { setLanguage(lang.code); setIsOpen(false) }}
                className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 ${
                  language === lang.code ? 'bg-[#1B4B8F]/[0.06]' : 'hover:bg-gray-50'
                }`}
              >
                <span className="font-bold text-xs" style={{ color: language === lang.code ? 'var(--blue)' : 'var(--blue-deep)', opacity: language === lang.code ? 1 : 0.4 }}>
                  {lang.flag}
                </span>
                <span style={{ color: language === lang.code ? 'var(--blue)' : '#666', fontWeight: language === lang.code ? 600 : 400 }}>
                  {lang.name}
                </span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

export default LanguageSwitcher
