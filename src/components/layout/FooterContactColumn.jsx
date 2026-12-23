import { Mail, MapPin, Phone } from 'lucide-react'
import { CONTACT_INFO } from '../../data/institutionalData'

/**
 * Columna de contacto y redes sociales del pie de página institucional.
 */
export default function FooterContactColumn({ linkClassName }) {
  const phoneHref = `tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-3">
        <h2 className="text-sm leading-5 font-semibold text-white">Contacto</h2>
        <ul className="flex flex-col gap-1.5 text-sm leading-5 text-white/85">
          <li>
            <a href={phoneHref} className={`${linkClassName} gap-2.5`}>
              <Phone
                className="size-4 shrink-0 text-brand-secondary"
                aria-hidden="true"
              />
              <span>{CONTACT_INFO.phone}</span>
            </a>
          </li>
          <li>
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className={`${linkClassName} gap-2.5 break-all`}
            >
              <Mail
                className="size-4 shrink-0 text-brand-secondary"
                aria-hidden="true"
              />
              <span>{CONTACT_INFO.email}</span>
            </a>
          </li>
          <li className="flex items-start gap-2.5 py-2 md:py-1">
            <MapPin
              className="mt-0.5 size-4 shrink-0 text-brand-secondary"
              aria-hidden="true"
            />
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
                aria-label={`${social.name} (abre en una nueva pestaña)`}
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
  )
}
