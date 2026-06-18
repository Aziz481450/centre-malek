import { useEffect, useRef, useState } from 'react'

const TextReveal = ({ text, className = '', delay = 0, once = true }) => {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay)
          if (once) observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [delay, once])

  const words = text.split(' ')

  return (
    <span ref={ref} className={`inline-block ${className}`}>
      {words.map((word, wordIndex) => (
        <span key={wordIndex} className="inline-block overflow-hidden mr-3">
          <span
            className="inline-block transition-all duration-700 ease-out"
            style={{
              transform: isVisible ? 'translateY(0)' : 'translateY(100%)',
              transitionDelay: `${wordIndex * 80}ms`,
            }}
          >
            {word}
          </span>
        </span>
      ))}
    </span>
  )
}

export default TextReveal
