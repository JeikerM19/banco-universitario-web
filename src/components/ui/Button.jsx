import { Link } from 'react-router-dom'

const VARIANT_CLASSES = {
  primary:
    'bg-brand-primary text-white hover:bg-brand-primary-hover focus-visible:outline-brand-primary',
  secondary:
    'border border-brand-primary bg-brand-background text-brand-primary hover:bg-surface-soft focus-visible:outline-brand-primary',
  inverse:
    'bg-brand-background text-brand-primary hover:bg-surface-mint focus-visible:outline-white',
  onBrand:
    'border border-white/85 bg-transparent text-white hover:bg-white/10 focus-visible:outline-white',
}

const BASE_CLASSES =
  'inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-brand-pill px-5 py-2.5 text-base leading-5 font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:pointer-events-none disabled:opacity-50'

/**
 * Botón reutilizable del BrandBoard.
 * Renderiza `<Link>` de React Router cuando recibe `to`, `<a>` con `href` o `<button>` por defecto.
 */
export default function Button({
  variant = 'primary',
  to,
  href,
  type = 'button',
  className = '',
  children,
  ...props
}) {
  const variantClass = VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary
  const classes = `${BASE_CLASSES} ${variantClass} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
