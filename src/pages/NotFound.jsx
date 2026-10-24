import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'

export default function NotFound() {
  return (
    <>
      <Seo title="Page Not Found — Lumen Works" description="The page you requested could not be found." />
      <section className="section" style={{ padding: '120px 0' }}>
        <div className="container text-center">
          <span className="eyebrow">404</span>
          <h1 className="h1" style={{ marginBottom: 18 }}>
            This page does not exist
          </h1>
          <p className="lead measure mx-auto" style={{ marginBottom: 32 }}>
            The page you were looking for may have been moved or never existed. Let's get you back
            to somewhere useful.
          </p>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/" className="btn btn--primary btn--lg">
              Back to Home
            </Link>
            <Link to="/contact" className="btn btn--outline btn--lg">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}