'use client'
import { useState, useEffect } from 'react'

import { useWinterSeason } from './WinterSeason'

const IMAGES = [
  { src: '/images/sloth-mascot.webp',     alt: 'SlothLabs mascot' },
  { src: '/images/opensourceslothy.webp', alt: 'Slothy — open source forever' },
]

export default function HeroMascotRotator() {
  const winter = useWinterSeason()
  const images = winter ? [{ src: '/images/slothy-winter.webp', alt: 'Slothy in a Santa hat among snowy fir trees' }, ...IMAGES] : IMAGES
  const [active, setActive] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActive(i => (i + 1) % images.length), 7000)
    return () => clearInterval(t)
  }, [images.length])

  return (
    <div className="relative flex justify-center md:justify-end order-2 md:order-1 w-fit max-w-full md:justify-self-end">
      <div className="absolute inset-0 flex items-center justify-center md:justify-end">
        <div className="w-80 h-80 lg:w-96 lg:h-96 rounded-full bg-[#4DA6FF]/12 blur-3xl" />
      </div>
      {/* Images always rendered and stacked — crossfade via opacity only */}
      <div className="hero-mascot-entrance relative z-10 w-[400px] h-[400px] max-w-[min(400px,calc(100vw-2rem))] select-none">
        {images.map((img, i) => (
          <div
            key={img.src}
            className="absolute inset-0 bg-no-repeat bg-center drop-shadow-2xl"
            style={{
              backgroundImage: `url(${img.src})`,
              backgroundSize: '100%',
              backgroundPosition: '50% 50%',
              opacity: i === active % images.length ? 1 : 0,
              transform: i === active % images.length ? 'scale(1)' : 'scale(0.97)',
              transition: 'opacity 2.5s cubic-bezier(0.4, 0, 0.2, 1), transform 3s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
            role={i === active % images.length ? 'img' : 'presentation'}
            aria-label={i === active % images.length ? img.alt : undefined}
          />
        ))}
      </div>
    </div>
  )
}
