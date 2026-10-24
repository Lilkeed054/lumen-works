import { Link } from 'react-router-dom'

export default function PageHero({ eyebrow, title, text, actions = [], children }) {
  return (
    <section className="page-hero">
      <div className="container">
        <div className="page-hero__inner">
          {eyebrow && <span className="eyebrow">{eyebrow}</span>}
          <h1 className="h1">{title}</h1>
          {text && <p className="lead">{text}</p>}
          {actions.length > 0 && (
            <div className="page-hero__actions">
              {actions.map((a, i) => (
                <Link
                  key={a.to + i}
                  to={a.to}
                  className={`btn ${a.variant === 'primary' ? 'btn--primary' : 'btn--outline'} btn--lg`}
                >
                  {a.label}
                </Link>
              ))}
            </div>
          )}
          {children}
        </div>
      </div>
    </section>
  )
}