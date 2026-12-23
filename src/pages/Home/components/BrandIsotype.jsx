/**
 * Isotipo geométrico oficial de Banco Universitario (forma de triángulo redondeado).
 * Usa `currentColor` para adaptarse a fondos claros, oscuros y chips de servicio.
 */
export const ISOTYPE_PATH =
  'M0 16.5C0 6.2 10.6 -0.3 19.6 4.7L69.8 25.1C79.4 29.0 79.4 39.0 69.8 42.9L19.6 63.3C10.6 68.3 0 61.8 0 51.5V16.5Z'

export default function BrandIsotype({ className = 'size-6 text-brand-secondary' }) {
  return (
    <svg
      viewBox="0 0 78 68"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d={ISOTYPE_PATH} fill="currentColor" />
    </svg>
  )
}
