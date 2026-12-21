import { Link } from 'react-router-dom'
import {
  BANKING_LINKS,
  BANK_INFO,
  NAV_LINKS,
} from '../../data/institutionalData'
import FooterContactColumn from './FooterContactColumn'

const ONLINE_BANKING_ITEMS = [
  { label: 'Iniciar sesión', to: BANKING_LINKS.login },
  { label: 'Abrir cuenta', to: BANKING_LINKS.register },
  { label: 'Recuperar contraseña', to: BANKING_LINKS.forgotPassword },
]

const FOOTER_LINK_CLASS =
  'inline-flex min-h-11 items-center rounded-brand-8 text-sm leading-5 text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white md:min-h-7'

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
          <nav
            aria-label="Navegación del pie de página"
            className="flex flex-col gap-3"
          >
            <h2 className="text-sm leading-5 font-semibold text-white">
              Navegación
            </h2>
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Columna 3: Banca en línea */}
          <nav aria-label="Banca en línea" className="flex flex-col gap-3">
            <h2 className="text-sm leading-5 font-semibold text-white">
              Banca en línea
            </h2>
            <ul className="flex flex-col gap-1">
              {ONLINE_BANKING_ITEMS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={FOOTER_LINK_CLASS}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Columna 4: Contacto y Síguenos */}
          <FooterContactColumn linkClassName={FOOTER_LINK_CLASS} />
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
