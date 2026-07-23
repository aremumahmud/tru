import { Link } from 'react-router-dom'

const VARIANTS = {
  primary: 'btn btn-mar',
  outline: 'btn btn-out',
  outlineWhite: 'btn btn-out-w',
}

export default function Button({
  to,
  href,
  variant = 'primary',
  className = '',
  children,
  type = 'button',
  ...rest
}) {
  const cls = `${VARIANTS[variant] || VARIANTS.primary} ${className}`.trim()

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} className={cls} {...rest}>
      {children}
    </button>
  )
}
