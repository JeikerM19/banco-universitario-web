import { Menu } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { BANK_INFO, BANKING_LINKS, NAV_LINKS } from '../../data/institutionalData'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)

  const openMenu = useCallback(() => setIsMenuOpen(true), [])
  const closeMenu = useCallback(() => setIsMenuOpen(false), [])

  return (
    <header className="sticky top-0 z-40 border-b border-surface-mint bg-brand-background">
      <div className="mx-auto flex h-[69px] max-w-7xl items-center justify-between gap-4 px-5 md:px-8 lg:h-[84px] lg:px-12">
        <Link
          to="/"
          className="inline-flex min-h-11 shrink-0 items-center rounded-brand-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
        >
          <img
            src="/assets/logos/logo-no-background.png"
            alt={BANK_INFO.name}
            className="h-6 w-auto lg:h-9"
          />
        </Link>

        <nav aria-label="Navegación principal" className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map(({ label, to }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm leading-5 whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary ${
                  isActive
                    ? 'font-medium text-brand-primary'
                    : 'text-brand-primary/80 hover:text-brand-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-1.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-brand-primary transition-opacity ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to={BANKING_LINKS.login}
            className="inline-flex h-[46px] min-w-[142px] items-center justify-center rounded-brand-pill border border-brand-primary bg-brand-background px-4 text-base whitespace-nowrap text-brand-primary transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            Iniciar sesión
          </Link>
          <Link
            to={BANKING_LINKS.register}
            className="inline-flex h-[46px] min-w-[142px] items-center justify-center rounded-brand-pill bg-brand-primary px-4 text-base whitespace-nowrap text-white transition-colors hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            Abrir cuenta
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to={BANKING_LINKS.login}
            className="inline-flex min-h-11 items-center justify-center rounded-brand-pill border border-brand-primary px-4 text-[13px] font-semibold whitespace-nowrap text-brand-primary transition-colors hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            Entrar
          </Link>
          <button
            ref={menuButtonRef}
            type="button"
            onClick={openMenu}
            aria-label="Abrir menú de navegación"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation-drawer"
            className="flex size-11 cursor-pointer items-center justify-center rounded-brand-12 bg-surface-soft text-brand-primary transition-colors hover:bg-surface-mint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} returnFocusRef={menuButtonRef} />
    </header>
  )
}
