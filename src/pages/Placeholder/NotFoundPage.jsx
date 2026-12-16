import { ArrowLeft, FileQuestion } from 'lucide-react'
import { Link } from 'react-router-dom'
import { BANK_INFO } from '../../data/institutionalData'

export default function NotFoundPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-surface-soft">
      <header className="flex min-h-20 items-center justify-center bg-brand-primary px-5 md:min-h-24">
        <img
          src="/assets/logos/logo-online-white.svg"
          alt={BANK_INFO.name}
          className="w-72 max-w-full md:w-96"
        />
      </header>
      <main className="grid flex-1 place-items-center px-5 py-10">
        <section className="w-full max-w-[560px] rounded-brand-16 border border-border-light bg-brand-background px-5 py-10 text-center md:p-12">
          <div className="mx-auto grid size-[72px] place-items-center rounded-full bg-surface-mint text-brand-primary">
            <FileQuestion size={34} aria-hidden="true" />
          </div>
          <p className="mt-5 text-sm font-semibold text-brand-primary">Error 404</p>
          <h1 className="mt-2 text-balance text-2xl font-bold text-text-primary md:text-3xl">
            Página no encontrada
          </h1>
          <p className="mt-4 text-balance text-text-secondary">
            Revisa la dirección o vuelve al inicio para seguir navegando.
          </p>
          <Link
            to="/"
            className="mt-8 inline-flex min-h-[50px] items-center gap-2 rounded-brand-8 bg-brand-primary px-6 font-semibold text-white hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary"
          >
            <ArrowLeft size={20} aria-hidden="true" />
            Volver al inicio
          </Link>
        </section>
      </main>
    </div>
  )
}
