import { CheckCircle2, X } from 'lucide-react'

/**
 * Confirmación visual mostrada tras validar y enviar el formulario en cliente (RNF-06).
 */
export default function ContactFormSuccess({ senderName, onDismiss }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="mt-5 flex items-start gap-3 rounded-brand-12 border border-border-light bg-surface-mint p-4 text-brand-primary"
    >
      <CheckCircle2
        size={20}
        strokeWidth={1.75}
        aria-hidden="true"
        className="mt-0.5 shrink-0 text-brand-primary"
      />
      <div className="min-w-0 flex-1 text-sm leading-5">
        <p className="font-semibold">¡Consulta recibida con éxito!</p>
        <p className="mt-0.5 font-normal text-brand-primary/85">
          Gracias, {senderName}. Un asesor responderá a tu correo en un máximo de
          24 horas hábiles.
        </p>
      </div>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Cerrar mensaje de confirmación"
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-brand-8 text-brand-primary/70 transition-colors hover:bg-brand-primary/10 hover:text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary md:size-8"
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
