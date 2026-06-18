import { useState, useEffect, useCallback } from 'react'
import { useLanguage } from '../context/LanguageContext'
import { Puzzle, Star, Check, X, RotateCcw, Trophy, Sparkles, Zap, Target, Flame, Heart } from 'lucide-react'

const games = {
  fr: [
    { question: 'Combien font 7 + 5 ?', options: ['10', '12', '13', '11'], correct: 1, icon: '🧮' },
    { question: 'Quelle est la couleur du ciel ?', options: ['Rouge', 'Bleu', 'Vert', 'Jaune'], correct: 1, icon: '🌤️' },
    { question: 'Combien de pattes a un chat ?', options: ['2', '6', '4', '8'], correct: 2, icon: '🐱' },
    { question: 'Quel animal fait "meow" ?', options: ['Chien', 'Oiseau', 'Chat', 'Poisson'], correct: 2, icon: '🐾' },
    { question: 'Combien font 3 x 4 ?', options: ['7', '14', '12', '10'], correct: 2, icon: '✖️' },
    { question: 'Quel fruit est jaune et long ?', options: ['Pomme', 'Banane', 'Orange', 'Raisin'], correct: 1, icon: '🍌' },
    { question: 'Dans quelle direction se couche le soleil ?', options: ['Est', 'Nord', 'Ouest', 'Sud'], correct: 2, icon: '🌅' },
    { question: 'Combien de mois a une année ?', options: ['10', '11', '12', '13'], correct: 2, icon: '📅' },
    { question: 'Quel est le plus grand océan ?', options: ['Atlantique', 'Pacifique', 'Indien', 'Arctique'], correct: 1, icon: '🌊' },
    { question: 'Combien de côtés a un triangle ?', options: ['2', '4', '3', '5'], correct: 2, icon: '🔺' },
  ],
  en: [
    { question: 'How much is 7 + 5?', options: ['10', '12', '13', '11'], correct: 1, icon: '🧮' },
    { question: 'What color is the sky?', options: ['Red', 'Blue', 'Green', 'Yellow'], correct: 1, icon: '🌤️' },
    { question: 'How many legs does a cat have?', options: ['2', '6', '4', '8'], correct: 2, icon: '🐱' },
    { question: 'Which animal says "meow"?', options: ['Dog', 'Bird', 'Cat', 'Fish'], correct: 2, icon: '🐾' },
    { question: 'How much is 3 x 4?', options: ['7', '14', '12', '10'], correct: 2, icon: '✖️' },
    { question: 'Which fruit is yellow and long?', options: ['Apple', 'Banana', 'Orange', 'Grape'], correct: 1, icon: '🍌' },
    { question: 'Which direction does the sun set?', options: ['East', 'North', 'West', 'South'], correct: 2, icon: '🌅' },
    { question: 'How many months in a year?', options: ['10', '11', '12', '13'], correct: 2, icon: '📅' },
    { question: 'What is the largest ocean?', options: ['Atlantic', 'Pacific', 'Indian', 'Arctic'], correct: 1, icon: '🌊' },
    { question: 'How many sides does a triangle have?', options: ['2', '4', '3', '5'], correct: 2, icon: '🔺' },
  ],
  ar: [
    { question: 'كم يساوي 7 + 5؟', options: ['10', '12', '13', '11'], correct: 1, icon: '🧮' },
    { question: 'ما لون السماء؟', options: ['أحمر', 'أزرق', 'أخضر', 'أصفر'], correct: 1, icon: '🌤️' },
    { question: 'كم رجلًا للقطة؟', options: ['2', '6', '4', '8'], correct: 2, icon: '🐱' },
    { question: 'أي حيوان يقول "مياو"؟', options: ['كلب', 'طائر', 'قط', 'سمكة'], correct: 2, icon: '🐾' },
    { question: 'كم يساوي 3 × 4؟', options: ['7', '14', '12', '10'], correct: 2, icon: '✖️' },
    { question: 'أي فاكهة صفراء وطويلة؟', options: ['تفاح', 'موز', 'برتقال', 'عنب'], correct: 1, icon: '🍌' },
    { question: 'في أي اتجاه تغرب الشمس؟', options: ['شرق', 'شمال', 'غرب', 'جنوب'], correct: 2, icon: '🌅' },
    { question: 'كم شهرًا في السنة؟', options: ['10', '11', '12', '13'], correct: 2, icon: '📅' },
    { question: 'ما هو أكبر محيط؟', options: ['الأطلسي', 'الهادئ', 'الهندي', 'الشمالي'], correct: 1, icon: '🌊' },
    { question: 'كم عدد أضلاع المثلث؟', options: ['2', '4', '3', '5'], correct: 2, icon: '🔺' },
  ],
}

const confettiColors = ['#1B4B8F', '#C41E3A', '#E8872A', '#2E8B57', '#D4A843', '#F5A623', '#25D366', '#E8365A']

const GameSection = () => {
  const { language, isArabic } = useLanguage()
  const [started, setStarted] = useState(false)
  const [currentQ, setCurrentQ] = useState(0)
  const [score, setScore] = useState(0)
  const [selected, setSelected] = useState(null)
  const [showResult, setShowResult] = useState(false)
  const [gameOver, setGameOver] = useState(false)
  const [confetti, setConfetti] = useState([])
  const [streak, setStreak] = useState(0)
  const [bestStreak, setBestStreak] = useState(0)
  const [shakeWrong, setShakeWrong] = useState(false)

  const questions = games[language] || games.fr
  const question = questions[currentQ]

  const spawnConfetti = useCallback(() => {
    const newConfetti = Array.from({ length: 30 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * 100,
      y: Math.random() * 50,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      delay: Math.random() * 0.6,
      size: Math.random() * 10 + 4,
      rotation: Math.random() * 360,
    }))
    setConfetti(newConfetti)
    setTimeout(() => setConfetti([]), 2500)
  }, [])

  useEffect(() => {
    if (showResult && selected === question.correct) {
      spawnConfetti()
    }
    if (showResult && selected !== question.correct) {
      setShakeWrong(true)
      setTimeout(() => setShakeWrong(false), 500)
    }
  }, [showResult, selected, question.correct, spawnConfetti])

  const handleAnswer = (index) => {
    if (showResult) return
    setSelected(index)
    setShowResult(true)
    const isCorrect = index === question.correct
    if (isCorrect) {
      const newStreak = streak + 1
      setScore(score + 1)
      setStreak(newStreak)
      if (newStreak > bestStreak) setBestStreak(newStreak)
    } else {
      setStreak(0)
    }
  }

  const nextQuestion = () => {
    if (currentQ + 1 < questions.length) {
      setCurrentQ(currentQ + 1)
      setSelected(null)
      setShowResult(false)
    } else {
      setGameOver(true)
    }
  }

  const restart = () => {
    setCurrentQ(0)
    setScore(0)
    setSelected(null)
    setShowResult(false)
    setGameOver(false)
    setStreak(0)
    setStarted(true)
  }

  const progress = ((currentQ + (showResult ? 1 : 0)) / questions.length) * 100
  const stars = score >= 8 ? 3 : score >= 5 ? 2 : score >= 3 ? 1 : 0
  const percentage = Math.round((score / questions.length) * 100)

  const labels = {
    fr: { play: 'Commencer le jeu', next: 'Question suivante', result: 'Résultats', restart: 'Rejouer', score: 'Score', question: 'Question', bravo: 'Bravo !', correct: 'Correct !', wrong: 'Raté !', tryAgain: 'Réessaie !', finished: 'Tu as terminé !', win: 'Gagné !' },
    en: { play: 'Start the game', next: 'Next question', result: 'Results', restart: 'Play again', score: 'Score', question: 'Question', bravo: 'Well done!', correct: 'Correct!', wrong: 'Wrong!', tryAgain: 'Try again!', finished: 'You finished!', win: 'Won!' },
    ar: { play: 'ابدأ اللعبة', next: 'السؤال التالي', result: 'النتائج', restart: 'إعادة اللعب', score: 'النتيجة', question: 'سؤال', bravo: 'أحسنت!', correct: 'صحيح!', wrong: 'خطأ!', tryAgain: 'حاول مرة أخرى!', finished: 'لقد أنهيت!', win: 'فاز!' },
  }
  const l = labels[language] || labels.fr

  if (!started) {
    return (
      <section className={`py-20 sm:py-24 md:py-32 lg:py-36 px-5 sm:px-6 relative overflow-hidden ${isArabic ? 'rtl' : ''}`}
        style={{ background: 'linear-gradient(180deg, var(--bg) 0%, var(--bg-warm) 100%)' }}>
        <div className="absolute inset-0 bg-pattern-dots" />
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-bold tracking-[0.2em] sm:tracking-[0.35em] uppercase mb-4 sm:mb-6 px-4 sm:px-5 py-2 sm:py-2.5 glass-blue rounded-full" style={{ color: 'var(--blue)' }}>
              <Puzzle className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              {isArabic ? 'العب وتعلم' : 'Jeu Éducatif'}
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-4 tracking-tight font-display" style={{ color: 'var(--blue-deep)' }}>
              {isArabic ? 'اختبر معلوماتك!' : 'Teste tes connaissances !'}
            </h2>
            <div className="w-12 sm:w-16 h-0.5 mx-auto mb-6 rounded-full" style={{ background: 'linear-gradient(90deg, var(--blue), var(--red), var(--orange), var(--green))' }} />
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto mb-8">
              {isArabic ? '10 أسئلة ممتعة للتحقق من معلوماتك' : '10 questions amusantes pour tester tes connaissances'}
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-[28px] sm:rounded-[32px] blur-xl sm:blur-2xl opacity-20" style={{ background: 'linear-gradient(135deg, rgba(27,75,143,0.15), rgba(196,30,58,0.1))' }} />
            <div className="relative card-premium p-8 sm:p-10 md:p-12 text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-6 sm:mb-8 rounded-3xl flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg, var(--blue), var(--blue-light))', boxShadow: '0 12px 40px rgba(27,75,143,0.3)' }}>
                <Puzzle className="w-10 h-10 sm:w-12 sm:h-12" strokeWidth={1.5} />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold mb-3 font-display" style={{ color: 'var(--blue-deep)' }}>
                {isArabic ? 'جاهز للتحدي؟' : 'Pris pour le défi ?'}
              </h3>
              <p className="text-gray-400 text-sm sm:text-base mb-8 max-w-md mx-auto">
                {isArabic ? 'أجب عن 10 أسئلة واحصل على أكبر عدد ممكن من النقاط!' : 'Réponds à 10 questions et obtiens le meilleur score possible !'}
              </p>
              <div className="flex items-center justify-center gap-6 mb-8 text-sm text-gray-400">
                <div className="flex items-center gap-2"><Target className="w-4 h-4" style={{ color: 'var(--blue)' }} /> 10 {isArabic ? 'أسئلة' : 'questions'}</div>
                <div className="flex items-center gap-2"><Flame className="w-4 h-4" style={{ color: 'var(--orange)' }} /> {isArabic ? 'سلسلة' : 'Série'}</div>
                <div className="flex items-center gap-2"><Trophy className="w-4 h-4" style={{ color: 'var(--gold)' }} /> 3 ★</div>
              </div>
              <button onClick={() => setStarted(true)} className="btn-blue px-10 py-4 rounded-full text-sm font-bold">
                <span className="relative z-10 flex items-center gap-3">
                  <Zap className="w-5 h-5" />
                  {l.play}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={`py-20 sm:py-24 md:py-32 lg:py-36 px-5 sm:px-6 relative overflow-hidden ${isArabic ? 'rtl' : ''}`}
      style={{ background: 'linear-gradient(180deg, var(--bg) 0%, var(--bg-warm) 100%)' }}>
      <div className="absolute inset-0 bg-pattern-dots" />
      <div className="max-w-4xl mx-auto relative z-10">
        {!gameOver ? (
          <div className="relative">
            <div className="absolute -inset-3 rounded-[28px] sm:rounded-[32px] blur-xl sm:blur-2xl opacity-20 transition-all duration-700" style={{ background: `linear-gradient(135deg, ${question.color}25, rgba(46,139,87,0.08))` }} />
            <div className={`relative card-premium p-5 sm:p-7 md:p-9 overflow-hidden ${shakeWrong ? 'animate-[shake_0.5s_ease-in-out]' : ''}`}>
              {confetti.map((c) => (
                <div key={c.id} className="absolute rounded-full pointer-events-none z-50"
                  style={{
                    left: `${c.x}%`, top: `${c.y}%`,
                    width: `${c.size}px`, height: `${c.size}px`,
                    background: c.color,
                    animation: `slide-in-up 1.5s ease-out ${c.delay}s forwards`,
                    opacity: 0,
                    transform: `rotate(${c.rotation}deg)`,
                  }} />
              ))}

              <div className="flex items-center justify-between mb-4 sm:mb-6">
                <div className="text-xs sm:text-sm font-medium" style={{ color: 'var(--blue)', opacity: 0.5 }}>
                  {l.question} {currentQ + 1}/{questions.length}
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                  {streak >= 2 && (
                    <div className="flex items-center gap-1 px-2 sm:px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-bold animate-pulse" style={{ background: 'rgba(232,135,42,0.1)', color: 'var(--orange)' }}>
                      <Flame className="w-3 h-3" />
                      {streak}x
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold" style={{ background: 'rgba(27,75,143,0.06)', color: 'var(--blue)' }}>
                    <Star className="w-3.5 h-3.5" />
                    {score}
                  </div>
                </div>
              </div>

              <div className="w-full h-1.5 sm:h-2 rounded-full mb-5 sm:mb-7 overflow-hidden" style={{ background: 'rgba(27,75,143,0.06)' }}>
                <div className="h-full rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${progress}%`, background: `linear-gradient(90deg, var(--blue), ${question.color})`, boxShadow: `0 0 12px ${question.color}40` }} />
              </div>

              <div className="text-center mb-2">
                <span className="text-4xl sm:text-5xl mb-4 block">{question.icon}</span>
              </div>

              <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-5 sm:mb-7 text-center leading-relaxed" style={{ color: '#1a1a1a' }}>
                {question.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 mb-5 sm:mb-7">
                {question.options.map((option, index) => {
                  const isSelected = selected === index
                  const isCorrectOption = index === question.correct
                  const showCorrect = showResult && isCorrectOption
                  const showWrong = showResult && isSelected && !isCorrectOption

                  let bg = 'rgba(255,255,255,0.9)'
                  let border = 'rgba(27,75,143,0.06)'
                  let text = '#1a1a1a'
                  let shadow = 'none'

                  if (showCorrect) { bg = 'rgba(46,139,87,0.06)'; border = '#2E8B57'; text = '#2E8B57'; shadow = '0 0 20px rgba(46,139,87,0.15)' }
                  else if (showWrong) { bg = 'rgba(196,30,58,0.06)'; border = '#C41E3A'; text = '#C41E3A'; shadow = '0 0 20px rgba(196,30,58,0.15)' }
                  else if (isSelected) { bg = `${question.color}08`; border = question.color }

                  return (
                    <button key={index} onClick={() => handleAnswer(index)}
                      className="relative p-3.5 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl text-left transition-all duration-300 border-2 hover:scale-[1.02] active:scale-[0.98] disabled:hover:scale-100"
                      style={{ background: bg, borderColor: border, color: text, boxShadow: shadow }}
                      disabled={showResult}>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg flex items-center justify-center text-xs sm:text-sm font-bold flex-shrink-0 transition-all duration-300"
                          style={{
                            background: showCorrect ? 'rgba(46,139,87,0.12)' : showWrong ? 'rgba(196,30,58,0.12)' : `${question.color}08`,
                            color: showCorrect ? '#2E8B57' : showWrong ? '#C41E3A' : question.color,
                          }}>
                          {showCorrect ? <Check className="w-4 h-4" /> : showWrong ? <X className="w-4 h-4" /> : String.fromCharCode(65 + index)}
                        </div>
                        <span className="font-semibold text-sm sm:text-base">{option}</span>
                      </div>
                    </button>
                  )
                })}
              </div>

              {showResult && (
                <div className="text-center animate-[slide-in-up_0.4s_ease-out]">
                  <div className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold mb-4 ${
                    selected === question.correct ? 'text-[#2E8B57]' : 'text-[#C41E3A]'
                  }`} style={{ background: selected === question.correct ? 'rgba(46,139,87,0.08)' : 'rgba(196,30,58,0.08)' }}>
                    {selected === question.correct ? (
                      <><Check className="w-4 h-4" /> {l.correct}</>
                    ) : (
                      <><X className="w-4 h-4" /> {l.wrong}</>
                    )}
                  </div>
                  <div>
                    <button onClick={nextQuestion} className="btn-blue px-6 sm:px-8 py-3 rounded-full text-sm font-bold">
                      <span className="relative z-10">
                        {currentQ + 1 < questions.length ? l.next : l.result}
                      </span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="relative">
            <div className="absolute -inset-3 rounded-[28px] sm:rounded-[32px] blur-xl sm:blur-2xl opacity-20" style={{ background: 'linear-gradient(135deg, rgba(27,75,143,0.15), rgba(212,168,67,0.1))' }} />
            <div className="relative card-premium p-8 sm:p-10 md:p-12 text-center overflow-hidden">
              <div className="absolute inset-0 bg-pattern-dots opacity-30" />

              <div className="relative z-10">
                <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-5 sm:mb-6 rounded-3xl flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg, var(--blue), var(--blue-light))', boxShadow: '0 12px 40px rgba(27,75,143,0.3)' }}>
                  <Trophy className="w-10 h-10 sm:w-12 sm:h-12" />
                </div>

                <h3 className="text-2xl sm:text-3xl font-black mb-2 font-display" style={{ color: 'var(--blue-deep)' }}>{l.bravo}</h3>
                <p className="text-gray-400 text-sm sm:text-base mb-5 sm:mb-6">{l.finished}</p>

                <div className="flex items-center justify-center gap-1.5 sm:gap-2 mb-5 sm:mb-6">
                  {[1, 2, 3].map((s) => (
                    <Star key={s} className="w-10 h-10 sm:w-12 sm:h-12" style={{ color: s <= stars ? '#D4A843' : 'rgba(0,0,0,0.08)', fill: s <= stars ? '#D4A843' : 'none', transform: s <= stars ? 'scale(1.1)' : 'scale(0.9)', transition: `all 0.4s ease ${s * 0.2}s` }} />
                  ))}
                </div>

                <div className="inline-flex items-center gap-3 sm:gap-4 px-6 sm:px-8 py-3 sm:py-4 rounded-2xl mb-5 sm:mb-6" style={{ background: 'rgba(27,75,143,0.04)' }}>
                  <div className="text-center">
                    <div className="text-[10px] sm:text-xs uppercase tracking-wider mb-0.5" style={{ color: 'var(--blue)', opacity: 0.5 }}>{l.score}</div>
                    <div className="text-2xl sm:text-3xl font-black" style={{ color: 'var(--blue)' }}>{score}/{questions.length}</div>
                  </div>
                  <div className="w-px h-8 bg-gray-200" />
                  <div className="text-center">
                    <div className="text-[10px] sm:text-xs uppercase tracking-wider mb-0.5" style={{ color: 'var(--orange)', opacity: 0.5 }}>{isArabic ? 'أفضل سلسلة' : 'Meilleure série'}</div>
                    <div className="text-2xl sm:text-3xl font-black" style={{ color: 'var(--orange)' }}>{bestStreak}</div>
                  </div>
                  <div className="w-px h-8 bg-gray-200" />
                  <div className="text-center">
                    <div className="text-[10px] sm:text-xs uppercase tracking-wider mb-0.5" style={{ color: 'var(--green)', opacity: 0.5 }}>%</div>
                    <div className="text-2xl sm:text-3xl font-black" style={{ color: 'var(--green)' }}>{percentage}%</div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <button onClick={restart} className="btn-blue px-8 py-3 rounded-full text-sm font-bold">
                    <span className="relative z-10 flex items-center gap-2 justify-center">
                      <RotateCcw className="w-4 h-4" /> {l.restart}
                    </span>
                  </button>
                  <a href="#contact" className="btn-outline-blue px-8 py-3 rounded-full text-sm font-bold">
                    <span className="flex items-center gap-2 justify-center">
                      <Heart className="w-4 h-4" /> {isArabic ? 'سجّل الآن' : "S'inscrire"}
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
          20%, 40%, 60%, 80% { transform: translateX(4px); }
        }
      `}</style>
    </section>
  )
}

export default GameSection
