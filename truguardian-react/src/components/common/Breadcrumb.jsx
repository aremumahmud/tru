import { Link } from 'react-router-dom'

export default function Breadcrumb({ items, className = 'crumb' }) {
  return (
    <nav className={className} aria-label="Breadcrumb">
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        return (
          <span key={item.name}>
            {isLast || !item.path ? (
              <em>{item.name}</em>
            ) : (
              <Link to={item.path}>{item.name}</Link>
            )}
            {!isLast && ' / '}
          </span>
        )
      })}
    </nav>
  )
}
