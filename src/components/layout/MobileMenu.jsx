import { ArrowRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { BANK_INFO, BANKING_LINKS, CONTACT_INFO, NAV_LINKS } from '../../data/institutionalData'

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

export default function MobileMenu({ isOpen, onClose, returnFocusRef }) {
  const { pathname } = useLocation()
  const closeButtonRef = useRef(null)
  const wasOpenRef = useRef(false)

  // Cierra el menú automáticamente si cambia la ruta (ej. navegación por historial).
  useEffect(() => {
    onClose()
  }, [pathname, onClose])

  // Gestiona foco, Escape, bloqueo de scroll y cierre automático al pasar a desktop (>= 1024px).
  useEffect(() => {
    if (!isOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false
        if (returnFocusRef?.current?.offsetParent !== null) returnFocusRef.current.focus()
      }
      return undefined
    }

    const mediaQuery = window.matchMedia('(min-width: 1024px)')
    if (mediaQuery.matches) {
      onClose()
      return undefined
    }

    wasOpenRef.current = true
    closeButtonRef.current?.focus()
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    const handleMediaChange = (event) => {
      if (event.matches) onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    mediaQuery.addEventListener('change', handleMediaChange)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      mediaQuery.removeEventListener('change', handleMediaChange)
    }
  }, [isOpen, onClose, returnFocusRef])

  if (!isOpen) return null

  const socialNames = CONTACT_INFO.socials.map((social) => social.name).join(' · ')
  const socialHandle = CONTACT_INFO.socials[0]?.handle ?? ''

  return (
    <div
      id="mobile-navigation-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Menú de navegación"
      className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-brand-primary text-white lg:hidden"
    >
      <div className="flex h-[72px] shrink-0 items-center justify-between px-5 md:px-8">
        <Link to="/" onClick={onClose} className={`inline-flex min-h-11 items-center gap-2 rounded-brand-8 ${focusRing}`}>
          <img src="/assets/favicon.png" alt="" className="h-3.5 w-[18px] object-contain" />
          <span className="text-[14.5px] font-bold tracking-wide uppercase">{BANK_INFO.name}</span>
        </Link>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar menú de navegación"
          className={`flex size-11 cursor-pointer items-center justify-center rounded-brand-12 bg-white/10 text-white transition-colors hover:bg-white/20 ${focusRing}`}
        >
          <X size={22} aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Navegación móvil" className="flex flex-col px-5 pt-2 md:px-8">
        {NAV_LINKS.map(({ label, to }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onClose}
            className={({ isActive }) =>
              `flex min-h-16 items-center justify-between border-b border-white/[0.08] text-xl font-semibold transition-colors ${focusRing} ${
                isActive ? 'text-brand-secondary' : 'text-white hover:text-brand-secondary'
              }`
            }
          >
            <span>{label}</span>
            <ArrowRight size={20} className="opacity-60" aria-hidden="true" />
          </NavLink>
        ))}
      </nav>

      <div className="mt-8 flex flex-col gap-2.5 px-5 md:px-8">
        <Link
          to={BANKING_LINKS.login}
          onClick={onClose}
          className={`flex min-h-[49px] w-full items-center justify-center rounded-brand-pill bg-brand-secondary px-4 text-[15px] font-bold text-white transition-opacity hover:opacity-90 ${focusRing}`}
        >
          Iniciar sesión
        </Link>
        <Link
          to={BANKING_LINKS.register}
          onClick={onClose}
          className={`flex min-h-[51px] w-full items-center justify-center rounded-brand-pill border-[1.5px] border-white/85 px-4 text-[15px] font-semibold text-white transition-colors hover:bg-white/10 ${focusRing}`}
        >
          Abrir cuenta
        </Link>
      </div>

      <div className="mt-5 flex flex-col items-start px-5 pb-6 text-[13.5px] text-white/85 md:px-8">
        <Link
          to={BANKING_LINKS.forgotPassword}
          onClick={onClose}
          className={`inline-flex min-h-11 items-center rounded-brand-8 transition-colors hover:text-white hover:underline ${focusRing}`}
        >
          Recuperar contraseña
        </Link>
      </div>

      <div className="mt-auto border-t border-white/[0.08] px-5 py-4 text-[12.5px] leading-relaxed text-white/85 md:px-8">
        <p className="break-words">{CONTACT_INFO.phone} · {CONTACT_INFO.email}</p>
        <p className="mt-1">{socialNames} — {socialHandle}</p>
      </div>
    </div>
  )
}
