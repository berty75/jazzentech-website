// PATH: src/components/SelectSombre.tsx
'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

type Option = { value: string; label: string }

// Menu déroulant aux couleurs du site public (fond sombre, doré).
// Utilisable à la souris, au doigt et au clavier (flèches, Entrée, Échap).
export default function SelectSombre({
  id, value, onChange, options, placeholder, labelId, describedBy,
}: {
  id: string
  value: string
  onChange: (value: string) => void
  options: Option[]
  placeholder: string
  labelId: string
  describedBy?: string
}) {
  const [ouvert, setOuvert] = useState(false)
  const [actif, setActif] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const choisi = options.find((o) => o.value === value)

  useEffect(() => {
    if (!ouvert) return
    const dehors = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOuvert(false)
    }
    document.addEventListener('pointerdown', dehors)
    return () => document.removeEventListener('pointerdown', dehors)
  }, [ouvert])

  const ouvrir = () => {
    setActif(Math.max(0, options.findIndex((o) => o.value === value)))
    setOuvert(true)
  }
  const choisir = (i: number) => {
    onChange(options[i].value)
    setOuvert(false)
  }

  const clavier = (e: React.KeyboardEvent) => {
    if (e.key === 'Tab') return setOuvert(false)
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End', 'Enter', ' ', 'Escape'].includes(e.key)) return
    e.preventDefault()
    if (!ouvert) {
      if (e.key !== 'Escape') ouvrir()
      return
    }
    if (e.key === 'Escape') setOuvert(false)
    else if (e.key === 'Enter' || e.key === ' ') choisir(actif)
    else if (e.key === 'Home') setActif(0)
    else if (e.key === 'End') setActif(options.length - 1)
    else setActif((i) => Math.min(options.length - 1, Math.max(0, i + (e.key === 'ArrowDown' ? 1 : -1))))
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={ouvert}
        aria-controls={`${id}-liste`}
        aria-labelledby={`${labelId} ${id}`}
        aria-describedby={describedBy}
        aria-activedescendant={ouvert ? `${id}-${actif}` : undefined}
        onClick={() => (ouvert ? setOuvert(false) : ouvrir())}
        onKeyDown={clavier}
        className="form-focus w-full flex items-center justify-between gap-3 px-3 md:px-4 py-2 md:py-3 rounded-lg text-left text-sm md:text-base transition-colors"
        style={{
          backgroundColor: 'rgba(26, 26, 26, 0.5)',
          border: `1px solid ${ouvert ? '#d4af37' : 'rgba(212, 175, 55, 0.3)'}`,
          color: choisi ? '#ffffff' : '#a8a29e',
        }}
      >
        {choisi ? choisi.label : placeholder}
        <ChevronDown
          className={`w-5 h-5 shrink-0 transition-transform ${ouvert ? 'rotate-180' : ''}`}
          style={{ color: '#d4af37' }}
          aria-hidden="true"
        />
      </button>

      {ouvert && (
        <ul
          id={`${id}-liste`}
          role="listbox"
          aria-labelledby={labelId}
          className="absolute left-0 right-0 z-30 mt-2 p-1.5 rounded-xl shadow-2xl"
          style={{ backgroundColor: '#2b1a1b', border: '1px solid rgba(212, 175, 55, 0.5)' }}
        >
          {options.map((o, i) => (
            <li
              key={o.value}
              id={`${id}-${i}`}
              role="option"
              aria-selected={o.value === value}
              onClick={() => choisir(i)}
              onPointerMove={() => setActif(i)}
              className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg cursor-pointer text-sm md:text-base"
              style={{
                backgroundColor: i === actif ? '#722f37' : 'transparent',
                color: o.value === value ? '#e3c25a' : '#f7f3e9',
              }}
            >
              {o.label}
              {o.value === value && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
