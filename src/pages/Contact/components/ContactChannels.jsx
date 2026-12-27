import { Mail, MapPin, Phone, Printer } from 'lucide-react'
import { CONTACT_INFO } from '../../../data/institutionalData'

const [STREET_ADDRESS, CITY_COUNTRY = 'Caracas, Venezuela'] =
  CONTACT_INFO.address.split(', Caracas, ')
const FULL_CITY = CITY_COUNTRY.startsWith('Caracas')
  ? CITY_COUNTRY
  : `Caracas, ${CITY_COUNTRY}`

const CHANNELS = [
  {
    id: 'address',
    label: 'Sede principal',
    value: STREET_ADDRESS,
    note: FULL_CITY,
    Icon: MapPin,
    valueClassName: 'text-sm leading-5 text-brand-primary/80 sm:text-base sm:leading-6',
  },
  {
    id: 'phone',
    label: 'Teléfono máster',
    value: CONTACT_INFO.phone,
    note: CONTACT_INFO.phoneNote,
    href: `tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`,
    Icon: Phone,
    valueClassName: 'text-lg leading-7 text-brand-primary sm:text-2xl sm:leading-8',
  },
  {
    id: 'fax',
    label: 'Línea de fax',
    value: CONTACT_INFO.fax,
    note: CONTACT_INFO.faxNote,
    Icon: Printer,
    valueClassName: 'text-lg leading-7 text-brand-primary sm:text-2xl sm:leading-8',
  },
  {
    id: 'email',
    label: 'Correo electrónico',
    value: CONTACT_INFO.email,
    note: CONTACT_INFO.emailNote,
    href: `mailto:${CONTACT_INFO.email}`,
    Icon: Mail,
    valueClassName: 'text-sm leading-5 break-all text-brand-primary/80 sm:text-base sm:leading-6',
  },
]

/**
 * Columna izquierda de canales oficiales de contacto fiel a 4_Contacto_Desktop 1 (1281:3401).
 */
export default function ContactChannels() {
  return (
    <section aria-label="Canales oficiales de contacto" className="flex flex-col gap-4">
      {CHANNELS.map(({ id, label, value, note, href, Icon, valueClassName }) => (
        <article
          key={id}
          className="flex flex-col gap-3 rounded-brand-16 border border-brand-primary/15 bg-brand-background p-5 md:p-7"
        >
          <div className="flex items-center gap-3.5">
            <span
              aria-hidden="true"
              className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-secondary/30 text-brand-primary/20"
            >
              <Icon size={22} strokeWidth={1.5} />
            </span>
            <div className="min-w-0 flex-1">
              <h2 className="text-xs leading-4 font-normal tracking-wide text-brand-primary/80 uppercase">
                {label}
              </h2>
              {href ? (
                <a
                  href={href}
                  className={`mt-0.5 inline-flex min-h-11 items-center rounded-brand-8 font-normal transition-colors hover:text-brand-primary-hover hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary md:min-h-7 ${valueClassName}`}
                >
                  {value}
                </a>
              ) : (
                <p className={`mt-0.5 font-normal ${valueClassName}`}>{value}</p>
              )}
            </div>
          </div>
          <p className="text-sm leading-5 font-normal text-brand-primary/80">{note}</p>
        </article>
      ))}
    </section>
  )
}
