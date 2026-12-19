import { Link } from 'react-router-dom'
import { BANK_INFO } from '../../data/institutionalData'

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
        </div>
      </div>
    </footer>
  )
}
