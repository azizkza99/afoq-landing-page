import { useEffect, useState } from 'react'
import BrandMark from './BrandMark'
import { CloseIcon, MenuIcon } from './Icons'

export default function Navbar({ copy, onToggleLanguage }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const links = [
    { href: '#approach', label: copy.nav.approach },
    { href: '#work', label: copy.nav.work },
    { href: '#services', label: copy.nav.services },
  ]

  useEffect(() => {
    if (!menuOpen) return undefined

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  const toggleLanguage = () => {
    setMenuOpen(false)
    onToggleLanguage()
  }

  return (
    <header className="absolute inset-x-0 top-0 z-40 px-5 py-4 sm:px-8">
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between"
        aria-label={copy.nav.primaryLabel}
      >
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="flex items-center gap-2 rounded-md"
        >
          <BrandMark />
          <span className="text-lg font-semibold text-sand">{copy.brand}</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-md text-sm text-sand/80 transition-colors hover:text-sand"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={copy.nav.languageLabel}
            className="rounded-md px-3 py-2 text-sm font-medium text-ember-soft transition-colors hover:bg-sand/10"
            dir="ltr"
          >
            {copy.nav.language}
          </button>
          <a
            href="#brief"
            className="hidden rounded-md border border-sand/35 px-4 py-2 text-sm font-medium text-sand backdrop-blur-sm transition-colors hover:border-sand hover:bg-sand/10 sm:block"
          >
            {copy.nav.brief}
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? copy.nav.menuClose : copy.nav.menuOpen}
            className="rounded-md p-2 text-sand md:hidden"
          >
            {menuOpen ? <CloseIcon size={20} /> : <MenuIcon size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen ? (
        <div
          id="mobile-navigation"
          className="rise-in mx-auto mt-2 flex max-w-6xl flex-col rounded-md border border-horizon bg-dusk/95 p-2 backdrop-blur-lg md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded px-4 py-3 text-base text-sand transition-colors hover:bg-sand/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#brief"
            onClick={() => setMenuOpen(false)}
            className="mt-2 rounded bg-ember px-4 py-3 text-center text-sm font-semibold text-dusk"
          >
            {copy.nav.brief}
          </a>
        </div>
      ) : null}
    </header>
  )
}
