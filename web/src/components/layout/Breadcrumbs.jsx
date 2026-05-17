import { Link } from 'react-router-dom'
import './Breadcrumbs.css'

export default function Breadcrumbs({ items }) {
  return (
    <nav className="breadcrumbs" aria-label="مسار التنقل">
      <ol className="breadcrumbs__list">
        {items.map((item, i) => (
          <li key={item.to ?? item.label} className="breadcrumbs__item">
            {i > 0 ? (
              <span className="breadcrumbs__sep" aria-hidden="true">
                ‹
              </span>
            ) : null}
            {item.to ? (
              <Link to={item.to} className="breadcrumbs__link">
                {item.label}
              </Link>
            ) : (
              <span className="breadcrumbs__current" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}
