import { Link } from 'react-router-dom'
import './ModuleCard.css'

export default function ModuleCard({ title, description, iconSrc, iconAlt, to }) {
  const body = (
    <div className="module-card__body">
      <div className="module-card__icon-wrap">
        <img className="module-card__icon" src={iconSrc} alt={iconAlt} />
      </div>
      <div className="module-card__text">
        <h3 className="module-card__title">{title}</h3>
        {description ? (
          <p className="module-card__desc">{description}</p>
        ) : null}
      </div>
      {to ? (
        <span className="module-card__chevron" aria-hidden="true">
          ‹
        </span>
      ) : null}
    </div>
  )

  if (to) {
    return (
      <Link to={to} className="module-card module-card--link">
        {body}
      </Link>
    )
  }

  return <article className="module-card">{body}</article>
}
