const ISOTYPE_PATH =
  'M1.3 41.1V19.5C1.3 9.2 6.8 0.4 20 0.4C38.5 0.4 55.2 1.8 66.2 7.2C73.4 11.2 77.5 18.6 77.5 24.1C77.5 29.8 73.1 35.8 64.5 40.9C50.4 49.4 33.4 63.4 16.5 63.4C7.2 63.4 1.3 56.8 1.3 46.8V41.1Z'

/**
 * Isotipo vectorial oficial reutilizado en el Hero y la franja de comunidad de Contacto.
 */
export default function ContactIsotype({ className }) {
  return (
    <svg viewBox="0 0 78 64" fill="none" aria-hidden="true" className={className}>
      <path d={ISOTYPE_PATH} fill="currentColor" />
    </svg>
  )
}
