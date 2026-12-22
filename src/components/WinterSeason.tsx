'use client'

import { useEffect, useState } from 'react'

export function useWinterSeason() {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const start = new Date(2026, 11, 1).getTime()
    const end = new Date(2027, 0, 6).getTime()
    let timer: ReturnType<typeof setTimeout>
    function update() {
      clearTimeout(timer)
      const now = Date.now()
      setVisible(now >= start && now < end)
      if (now < end) timer = setTimeout(update, Math.min(86400000, (now < start ? start : end) - now))
    }
    update()
    document.addEventListener('visibilitychange', update)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
  return visible
}

export default function WinterSeason() {
  return useWinterSeason() ? (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-20 overflow-hidden text-sky-200/25">
      <svg className="absolute -left-2 top-1/3" width="29" height="29" viewBox="-16 -16 32 32" fill="none" stroke="currentColor">
        <defs><path id="ice-arm" d="M0 0V-14M-4 -9l4 3 4-3" /></defs>
        {[0,60,120,180,240,300].map(a => <use key={a} href="#ice-arm" transform={`rotate(${a})`} />)}
      </svg>
      <svg className="absolute -right-1 bottom-1/4" width="20" height="20" viewBox="-16 -16 32 32" fill="none" stroke="currentColor">
        {[0,60,120,180,240,300].map(a => <use key={a} href="#ice-arm" transform={`rotate(${a})`} />)}
      </svg>
    </div>
  ) : null
}
