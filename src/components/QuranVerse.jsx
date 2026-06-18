import { useState, useEffect } from 'react'
import { useLanguage } from '../context/LanguageContext'

const quranVerses = [
  {
    arabic: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ',
    french: 'Au nom d\'Allah, le Tout Miséricordieux, le Très Miséricordieux',
    english: 'In the name of Allah, the Most Gracious, the Most Merciful',
    sourate: 'Al-Fatiha',
    number: '1:1'
  },
  {
    arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    french: 'Certes, avec la difficulté vient la facilité',
    english: 'Verily, with hardship comes ease',
    sourate: 'Ash-Sharh',
    number: '94:6'
  },
  {
    arabic: 'وَقُل رَّبِّ زِدْنِي عِلْمًا',
    french: 'Et dis : "Mon Seigneur, augmente-moi en science"',
    english: 'And say: "My Lord, increase me in knowledge"',
    sourate: 'Ta-Ha',
    number: '20:114'
  },
  {
    arabic: 'إِنَّ اللَّهَ لَا يُضِيعُ أَجْرَ الْمُحْسِنِينَ',
    french: 'Allah ne laisse pas perdre la récompense des bienfaisants',
    english: 'Indeed, Allah does not allow to be lost the reward of those who do good',
    sourate: 'Yusuf',
    number: '12:90'
  },
  {
    arabic: 'وَتَعَاوَنُوا عَلَى الْبِرِّ وَالتَّقْوَىٰ',
    french: 'Entraidez-vous dans la piété et la crainte d\'Allah',
    english: 'Cooperate in righteousness and piety',
    sourate: 'Al-Ma\'ida',
    number: '5:2'
  },
  {
    arabic: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    french: 'Certes, Allah est avec les patients',
    english: 'Indeed, Allah is with the patient',
    sourate: 'Al-Baqara',
    number: '2:153'
  },
  {
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    french: 'Seigneur, donne-nous le bien dans cette vie et le bien dans l\'autre vie, et protège-nous du châtiment du feu',
    english: 'Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the Fire',
    sourate: 'Al-Baqara',
    number: '2:201'
  }
]

const QuranVerse = () => {
  const [currentVerse, setCurrentVerse] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const { language } = useLanguage()

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true)
      setTimeout(() => {
        setCurrentVerse((prev) => (prev + 1) % quranVerses.length)
        setIsAnimating(false)
      }, 500)
    }, 6000)

    return () => clearInterval(interval)
  }, [])

  const verse = quranVerses[currentVerse]
  const translation = language === 'ar' ? verse.french : language === 'en' ? verse.english : verse.french

  return (
    <div className="relative py-4 sm:py-5 md:py-6 lg:py-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#1B4B8F]/[0.03] to-transparent" />
      
      <div className="max-w-4xl mx-auto px-5 sm:px-6 text-center">
        <div
          className={`transition-all duration-500 ${
            isAnimating ? 'opacity-0 transform translate-y-3' : 'opacity-100 transform translate-y-0'
          }`}
        >
          <p className="font-arabic text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl mb-3 sm:mb-4 md:mb-5 leading-relaxed" dir="rtl"
            style={{ color: 'var(--blue)' }}>
            {verse.arabic}
          </p>
          <p className="text-gray-400 text-xs sm:text-sm md:text-base lg:text-lg italic mb-2 sm:mb-3 md:mb-4 px-2">
            {translation}
          </p>
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 md:gap-3 text-[10px] sm:text-xs md:text-sm text-gray-400">
            <span className="px-2 sm:px-3 py-1 rounded-full text-[10px] sm:text-xs"
              style={{ background: 'rgba(27,75,143,0.06)', color: 'var(--blue)' }}>
              {verse.sourate}
            </span>
            <span>-</span>
            <span>{verse.number}</span>
          </div>
        </div>
      </div>

      <div className="absolute left-1.5 sm:left-2 md:left-4 top-1/2 -translate-y-1/2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-arabic select-none"
        style={{ color: 'rgba(27,75,143,0.08)' }}>&#xFD3F;</div>
      <div className="absolute right-1.5 sm:right-2 md:right-4 top-1/2 -translate-y-1/2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-arabic select-none"
        style={{ color: 'rgba(27,75,143,0.08)' }}>&#xFD3E;</div>
    </div>
  )
}

export default QuranVerse
