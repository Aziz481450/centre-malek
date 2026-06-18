import { useEffect, useRef } from 'react'

const IslamicParticles = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let particles = []
    let calligraphyElements = []

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const islamicSymbols = ['۞', '﷽', '﴾', '﴿', '★', '✦', '◆', '❋']

    class Particle {
      constructor() {
        this.reset()
      }

      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 2 + 0.5
        this.speedX = (Math.random() - 0.5) * 0.3
        this.speedY = (Math.random() - 0.5) * 0.3
        this.opacity = Math.random() * 0.5 + 0.1
        this.color = Math.random() > 0.5 ? 'gold' : 'cyan'
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x < 0 || this.x > canvas.width) this.speedX *= -1
        if (this.y < 0 || this.y > canvas.height) this.speedY *= -1
      }

      draw() {
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fillStyle = this.color === 'gold'
          ? `rgba(212, 175, 55, ${this.opacity})`
          : `rgba(0, 212, 255, ${this.opacity})`
        ctx.fill()
      }
    }

    class CalligraphyElement {
      constructor() {
        this.reset()
      }

      reset() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.symbol = islamicSymbols[Math.floor(Math.random() * islamicSymbols.length)]
        this.size = Math.random() * 30 + 20
        this.opacity = Math.random() * 0.05 + 0.02
        this.speedY = (Math.random() - 0.5) * 0.2
        this.speedX = (Math.random() - 0.5) * 0.1
        this.rotation = Math.random() * Math.PI * 2
        this.rotationSpeed = (Math.random() - 0.5) * 0.01
      }

      update() {
        this.y += this.speedY
        this.x += this.speedX
        this.rotation += this.rotationSpeed

        if (this.y < -50 || this.y > canvas.height + 50) {
          this.y = this.y < 0 ? canvas.height + 50 : -50
        }
        if (this.x < -50 || this.x > canvas.width + 50) {
          this.x = this.x < 0 ? canvas.width + 50 : -50
        }
      }

      draw() {
        ctx.save()
        ctx.translate(this.x, this.y)
        ctx.rotate(this.rotation)
        ctx.font = `${this.size}px serif`
        ctx.fillStyle = `rgba(212, 175, 55, ${this.opacity})`
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(this.symbol, 0, 0)
        ctx.restore()
      }
    }

    const init = () => {
      resize()
      const numberOfParticles = Math.min((canvas.width * canvas.height) / 12000, 80)
      particles = Array.from({ length: numberOfParticles }, () => new Particle())
      calligraphyElements = Array.from({ length: 15 }, () => new CalligraphyElement())
    }

    const drawConnections = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < 100) {
            const opacity = (1 - distance / 100) * 0.1
            ctx.beginPath()
            const gradient = ctx.createLinearGradient(
              particles[i].x, particles[i].y,
              particles[j].x, particles[j].y
            )
            gradient.addColorStop(0, `rgba(212, 175, 55, ${opacity})`)
            gradient.addColorStop(1, `rgba(0, 212, 255, ${opacity})`)
            ctx.strokeStyle = gradient
            ctx.lineWidth = 0.5
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      calligraphyElements.forEach(el => {
        el.update()
        el.draw()
      })

      particles.forEach(particle => {
        particle.update()
        particle.draw()
      })

      drawConnections()
      animationFrameId = requestAnimationFrame(animate)
    }

    init()
    animate()

    window.addEventListener('resize', init)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
    />
  )
}

export default IslamicParticles
