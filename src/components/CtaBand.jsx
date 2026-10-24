import { Link } from 'react-router-dom'

export default function CtaBand({
  title = 'Ready to Build Something Great?',
  text = "Tell us about your business and let's create a digital solution that helps you move forward.",
  primary = { label: 'Start a Project', to: '/contact' },
  secondary = { label: 'Contact Us', to: '/contact' },
}) {
  return (
    <section className="section section--sm">
      <div className="container">
        <div className="cta-band">
          <h2 className="h2">{title}</h2>
          <p className="lead measure">{text}</p>
          <div className="cta-band__actions">
            <Link to={primary.to} className="btn btn--primary btn--lg">
              {primary.label}
            </Link>
            <Link to={secondary.to} className="btn btn--ghost-light btn--lg">
              {secondary.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}