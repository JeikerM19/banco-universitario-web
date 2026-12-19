import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  BANKING_LINKS,
  BANK_INFO,
  CONTACT_INFO,
  NAV_LINKS,
} from '../../data/institutionalData'

const ONLINE_BANKING_ITEMS = [
  { label: 'Iniciar sesión', to: BANKING_LINKS.login },
  { label: 'Abrir cuenta', to: BANKING_LINKS.register },
  { label: 'Recuperar contraseña', to: BANKING_LINKS.forgotPassword },
]

const linkClassName =
  'inline-flex min-h-[28px] items-center rounded-brand-8 text-sm leading-5 text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

/**
 * Pie de página institucional responsive del Banco Universitario.
 * En Desktop muestra 4 columnas, 2 en Tablet y 1 apilada en Móvil.
 */
export default function Footer() {
  return (
    <footer className="bg-brand-primary text-white">
      <div className="mx-auto max-w-7xl px-5 pt-14 pb-8 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Columna 1: Marca */}
          <div className="flex flex-col items-start gap-4">
            <Link
              to="/"
              aria-label={`Ir al inicio de ${BANK_INFO.name}`}
              className="inline-flex rounded-brand-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <img
                src="/assets/logos/logo-online-white.svg"
                alt={BANK_INFO.name}
                className="h-8 w-auto max-w-[200px] object-contain"
              />
            </Link>
            <p className="max-w-xs text-sm leading-5 text-white/85">
              {BANK_INFO.footerTagline}
            </p>
            <p className="text-xs leading-4 text-text-on-brand-soft">
              {BANK_INFO.legal.regulator}
            </p>
          </div>

          {/* Columna 2: Navegación */}
          <nav aria-label="Navegación del pie de página" className="flex flex-col gap-3">
            <h2 className="text-sm leading-5 font-semibold text-white">
              Navegación
            </h2>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClassName}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Columna 3: Banca en línea */}
          <div className="flex flex-col gap-3">
            <h2 className="text-sm leading-5 font-semibold text-white">
              Banca en línea
            </h2>
            <ul className="flex flex-col gap-2">
              {ONLINE_BANKING_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClassName}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1 text-sm leading-5 text-text-on-brand-soft">
                Términos de servicio
              </li>
            </ul>
          </div>

          {/* Columna 4: Contacto y Síguenos */}
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-3">
              <h2 className="text-sm leading-5 font-semibold text-white">
                Contacto
              </h2>
              <ul className="flex flex-col gap-2.5 text-sm leading-5 text-white/85">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-secondary" aria-hidden="true" />
                  <span>{CONTACT_INFO.phone}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand-secondary" aria-hidden="true" />
                  <span className="break-all">{CONTACT_INFO.email}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-brand-secondary" aria-hidden="true" />
                  <span>{CONTACT_INFO.address}</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="text-sm leading-5 font-semibold text-white">Síguenos</h3>
              <ul className="flex flex-wrap items-center gap-x-4 gap-y-1">
                {CONTACT_INFO.socials.map((social) => (
                  <li key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClassName}
                    >
                      {social.name}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="text-xs leading-4 text-text-on-brand-soft">
                {CONTACT_INFO.socials[0]?.handle}
              </p>
            </div>
          </div>
        </div>

        {/* Barra legal inferior */}
        <div className="mt-10 border-t border-white/20 pt-6">
          <p className="text-xs leading-4 text-text-on-brand-soft">
            {BANK_INFO.legal.copyright}
          </p>
        </div>
      </div>
    </footer>
  )
}
