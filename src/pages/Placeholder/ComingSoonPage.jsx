import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BANK_INFO } from '../../data/institutionalData'

export default function ComingSoonPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-brand-background">
      <header className="flex flex-col-reverse items-center justify-between gap-2 bg-brand-primary px-5 pt-5 pb-2 md:min-h-24 md:flex-row md:px-8 md:py-4 lg:px-12">
        <Link
          to="/"
          className="inline-flex min-h-11 items-center gap-2 rounded-brand-8 px-3 font-semibold text-white hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <ArrowLeft size={20} aria-hidden="true" />
          Volver al sitio web
        </Link>
        <img
          src="/assets/logos/logo-online-white.svg"
          alt={BANK_INFO.name}
          className="w-72 max-w-full md:w-[42vw] lg:max-w-[463px]"
        />
      </header>

      <main className="grid flex-1 grid-rows-[auto_1fr] md:grid-cols-[46%_54%] md:grid-rows-1">
        <div className="self-center px-5 py-12 text-center md:px-8 md:text-left lg:pl-[7vw]">
          <p className="mb-4 inline-block rounded-brand-pill bg-surface-mint px-4 py-2 text-sm font-semibold text-brand-primary">
            Próximamente
          </p>
          <h1 className="text-balance text-4xl font-bold text-brand-primary md:text-[min(4.6vw,5rem)] md:leading-tight">
            Banca en Línea
          </h1>
          <p className="mt-5 max-w-sm text-balance text-text-primary md:text-lg">
            Este módulo estará disponible en el Parcial III.
          </p>
        </div>
        <div className="relative min-h-64 overflow-hidden rounded-t-[50%_16%] md:rounded-none md:rounded-l-[28%_50%]">
          <img
            src="/assets/photos/students-in-discussion.webp"
            alt=""
            className="absolute inset-0 size-full object-cover object-[32%_center] lg:object-center"
          />
        </div>
      </main>
    </div>
  )
}
