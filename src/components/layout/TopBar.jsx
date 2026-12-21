import { MapPin } from 'lucide-react'
import { CONTACT_INFO } from '../../data/institutionalData'

export default function TopBar() {
  const phoneHref = `tel:${CONTACT_INFO.phone.replace(/\s+/g, '')}`

  return (
    <div className="hidden bg-brand-primary text-white/90 lg:block">
      <div className="mx-auto flex min-h-10 max-w-7xl items-center justify-between gap-6 px-5 py-2 text-xs leading-4 md:px-8 lg:px-12">
        <p className="flex min-w-0 items-center gap-2">
          <MapPin size={14} className="shrink-0" aria-hidden="true" />
          <span className="truncate">{CONTACT_INFO.address}</span>
        </p>

        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <a
            href={phoneHref}
            className="rounded-sm transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {CONTACT_INFO.phone}
          </a>
          <span aria-hidden="true">·</span>
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="rounded-sm transition-colors hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {CONTACT_INFO.email}
          </a>
        </div>
      </div>
    </div>
  )
}
