import { ArrowRight } from 'lucide-react'
import { useState } from 'react'

const INITIAL_VALUES = {
  fullName: '',
  idNumber: '',
  email: '',
  message: '',
}

const LABEL_CLASS =
  'block text-xs leading-4 font-normal tracking-wide text-brand-primary/80 uppercase'

const INPUT_CLASS =
  'mt-2 w-full rounded-brand-8 border border-brand-primary/15 bg-surface-soft px-4 text-sm leading-5 font-normal text-text-primary placeholder:text-brand-primary/50 transition-colors focus:border-brand-primary focus:bg-brand-background focus:outline-2 focus:outline-offset-0 focus:outline-brand-primary/20'

/**
 * Formulario visual de consulta fiel a 4_Contacto_Desktop 1 (1281:3438).
 * 100% estático en cliente (RNF-06, sin llamadas HTTP a la API).
 */
export default function ContactForm() {
  const [formValues, setFormValues] = useState(INITIAL_VALUES)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormValues((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
  }

  return (
    <section
      aria-labelledby="contact-form-heading"
      className="flex h-full flex-col pt-2 md:rounded-brand-16 md:border md:border-brand-primary/15 md:bg-brand-background md:p-8 lg:p-10"
    >
      <h2
        id="contact-form-heading"
        className="text-2xl leading-8 font-normal text-brand-primary"
      >
        Envíanos un mensaje
      </h2>
      <p className="mt-2 text-sm leading-5 font-normal text-brand-primary/80">
        Completa los campos y un asesor se pondrá en contacto contigo.
      </p>

      <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-1 flex-col gap-5">
        <div>
          <label htmlFor="contact-full-name" className={LABEL_CLASS}>
            Nombre completo
          </label>
          <input
            id="contact-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            value={formValues.fullName}
            onChange={handleChange}
            placeholder="Ej: Juan Pérez"
            className={`${INPUT_CLASS} min-h-11 py-2.5`}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="contact-id-number" className={LABEL_CLASS}>
              Cédula de identidad
            </label>
            <input
              id="contact-id-number"
              name="idNumber"
              type="text"
              value={formValues.idNumber}
              onChange={handleChange}
              placeholder="V-12345678"
              className={`${INPUT_CLASS} min-h-11 py-2.5`}
            />
          </div>

          <div>
            <label htmlFor="contact-email" className={LABEL_CLASS}>
              Correo universitario
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              value={formValues.email}
              onChange={handleChange}
              placeholder="usuario@ucla.edu.ve"
              className={`${INPUT_CLASS} min-h-11 py-2.5`}
            />
          </div>
        </div>

        <div className="flex flex-1 flex-col">
          <label htmlFor="contact-message" className={LABEL_CLASS}>
            Mensaje o consulta
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={formValues.message}
            onChange={handleChange}
            placeholder="Escribe aquí tu consulta o requerimiento..."
            className={`${INPUT_CLASS} min-h-[120px] flex-1 resize-y py-3.5`}
          />
        </div>

        <button
          type="submit"
          className="inline-flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-brand-12 bg-brand-primary px-5 py-3 text-base leading-5 font-normal text-white transition-colors hover:bg-brand-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
        >
          <span>Enviar consulta al banco</span>
          <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />
        </button>
      </form>
    </section>
  )
}
