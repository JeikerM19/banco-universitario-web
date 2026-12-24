import {
  ArrowLeftRight,
  ArrowRight,
  Check,
  ReceiptText,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { BANKING_LINKS } from '../../../data/institutionalData'
import BrandIsotype from './BrandIsotype'

const MOCKUP_ACTIONS = [
  { label: 'Transferir', to: BANKING_LINKS.login, Icon: ArrowLeftRight },
  { label: 'Movimientos', to: BANKING_LINKS.login, Icon: ReceiptText },
  { label: 'Contactos', to: BANKING_LINKS.login, Icon: Users },
]

/**
 * Tarjeta flotante de confirmación mostrada junto al mockup en el Hero (1281:3533).
 */
export function TransferNotificationCard({ className = '' }) {
  return (
    <div
      className={`flex items-center gap-3 rounded-brand-16 bg-brand-background px-4 py-3 shadow-[0_8px_24px_rgba(8,95,99,0.12)] ${className}`.trim()}
    >
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-secondary/25 text-brand-primary/35"
      >
        <Check size={17} strokeWidth={1.75} />
      </span>
      <div className="min-w-0">
        <p className="text-sm leading-5 font-normal text-brand-primary/80">
          Transferencia enviada
        </p>
        <p className="text-xs leading-4 font-normal text-brand-primary/70">
          Entre estudiantes · Sin comisión
        </p>
      </div>
    </div>
  )
}

/**
 * Mockup interactivo del teléfono de Banca en Línea para el Hero (1281:3499).
 */
export default function OnlineBankingMockup({ className = '' }) {
  return (
    <aside
      aria-label="Vista previa de Banca en línea"
      className={`w-full rounded-brand-20 border border-surface-mint bg-brand-background p-2.5 shadow-[0_12px_32px_rgba(8,95,99,0.16)] lg:w-[184px] ${className}`.trim()}
    >
      {/* Cabecera del teléfono */}
      <div className="flex items-center gap-2 rounded-brand-12 bg-brand-primary px-3 py-2.5 text-white">
        <BrandIsotype className="w-6 shrink-0 text-brand-secondary/45" />
        <span className="truncate text-xs leading-4 font-normal text-white/90">
          Banca en línea
        </span>
      </div>

      {/* Saldo disponible */}
      <div className="mt-2 rounded-brand-12 bg-brand-secondary/25 px-3 py-2">
        <p className="text-xs leading-4 font-normal text-brand-primary/80">
          Saldo disponible
        </p>
        <p
          aria-label="Saldo oculto por seguridad"
          className="mt-0.5 text-2xl leading-8 font-normal tracking-[0.06em] text-brand-primary"
        >
          ••••••
        </p>
      </div>

      {/* Accesos rápidos */}
      <nav aria-label="Accesos rápidos de banca en línea" className="mt-2 flex flex-col gap-1.5">
        {MOCKUP_ACTIONS.map(({ label, to, Icon }) => (
          <Link
            key={label}
            to={to}
            className="group flex min-h-11 items-center gap-2.5 rounded-brand-12 border border-surface-mint bg-brand-background px-2 py-1 text-brand-primary transition-colors hover:border-border-light hover:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary lg:min-h-[38px]"
          >
            <span
              aria-hidden="true"
              className="relative flex h-6 w-7 shrink-0 items-center justify-center"
            >
              <BrandIsotype className="absolute inset-0 size-full text-brand-secondary/30 transition-colors group-hover:text-brand-secondary/45" />
              <Icon size={12} strokeWidth={1.5} className="relative text-brand-primary/40" />
            </span>
            <span className="flex-1 truncate text-xs leading-4 font-normal text-brand-primary/80">
              {label}
            </span>
            <ArrowRight
              size={12}
              strokeWidth={1.5}
              aria-hidden="true"
              className="shrink-0 text-brand-primary/25 transition-transform group-hover:translate-x-0.5 group-hover:text-brand-primary/60"
            />
          </Link>
        ))}
      </nav>
    </aside>
  )
}
