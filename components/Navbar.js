'use client'
import { useState, useEffect } from 'react'

const links = [
  { label: 'Programs', href: '#programs' },
  { label: 'BMI Check', href: '#bmi' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Results', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
      const sections = document.querySelectorAll('section[id]')
      let current = ''
      sections.forEach(s => { if (window.scrollY >= s.offsetTop - 120) current = s.id })
      setActiveSection(current)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => {
    setMenuOpen(false)
    document.body.style.overflow = ''
  }
  const toggleMenu = () => {
    const next = !menuOpen
    setMenuOpen(next)
    document.body.style.overflow = next ? 'hidden' : ''
  }

  return (
    <>
      {/* Main nav */}
      <nav className={`fixed top-0 left-0 right-0 z-[1000] flex items-center justify-between transition-all duration-500
        px-5 md:px-10 lg:px-16
        ${scrolled ? 'py-3 bg-brand-black/95 backdrop-blur-xl border-b border-brand-border' : 'py-5 bg-transparent'}`}>

        <a href="#hero" className="font-bebas text-2xl md:text-3xl tracking-[4px] text-brand-cream z-10">
          APE<span className="text-brand-red">X</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-6 lg:gap-10 list-none">
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href}
                className={`font-condensed font-bold text-[12px] tracking-[3px] uppercase transition-colors duration-200 relative group
                  ${activeSection === l.href.slice(1) ? 'text-brand-cream' : 'text-brand-muted hover:text-brand-cream'}`}>
                {l.label}
                <span className={`absolute -bottom-1 left-0 h-px bg-brand-red transition-all duration-300
                  ${activeSection === l.href.slice(1) ? 'w-full' : 'w-0 group-hover:w-full'}`} />
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact"
          className="hidden md:inline-block font-condensed font-bold text-[12px] tracking-[3px] uppercase bg-brand-red text-brand-black clip-btn px-6 py-3 hover:bg-brand-cream transition-colors duration-300">
          FREE TRIAL
        </a>

        {/* Hamburger */}
        <button onClick={toggleMenu} aria-label="Toggle menu"
          className="md:hidden flex flex-col gap-[5px] p-2 z-10">
          <span className={`block w-6 h-0.5 bg-brand-cream transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
          <span className={`block w-6 h-0.5 bg-brand-cream transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-brand-cream transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div onClick={closeMenu}
        className={`fixed inset-0 bg-black/70 backdrop-blur-sm z-[998] transition-opacity duration-300 md:hidden
          ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`} />

      {/* Mobile drawer */}
      <div className={`fixed top-0 right-0 h-full w-[min(320px,85vw)] bg-brand-deep border-l border-brand-border z-[999]
        flex flex-col pt-20 pb-10 px-8 gap-0 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] md:hidden
        ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="font-bebas text-3xl tracking-[4px] text-brand-cream mb-8">
          APE<span className="text-brand-red">X</span>
        </div>
        {links.map(l => (
          <a key={l.href} href={l.href} onClick={closeMenu}
            className="font-bebas text-4xl tracking-[2px] text-brand-cream py-3 border-b border-brand-border hover:text-brand-red transition-colors duration-200">
            {l.label}
          </a>
        ))}
        <a href="#contact" onClick={closeMenu}
          className="mt-8 text-center font-condensed font-bold text-[13px] tracking-[3px] uppercase bg-brand-red text-brand-black clip-btn py-4 hover:bg-brand-cream transition-colors duration-300">
          FREE TRIAL
        </a>
      </div>
    </>
  )
}
