import { Link } from 'react-router-dom'
import Seo from './Seo.jsx'
import Icon from './Icon.jsx'
import PageHero from './PageHero.jsx'
import CtaBand from './CtaBand.jsx'
import { serviceDetails, processSteps } from '../data/Site.js'

export default function ServiceDetail({ slug }) {
  const d = serviceDetails[slug]
  if (!d) return null

  return (
    <>
      <Seo title={`${d.eyebrow} — Lumen Works`} description={d.intro} />

      <PageHero
        eyebrow={d.eyebrow}
        title={d.title}
        text={d.intro}
        actions={[
          { label: 'Request a Quote', to: '/contact', variant: 'primary' },
          { label: 'View Pricing', to: '/pricing' },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What We Offer</span>
            <h2 className="h2">Capabilities Included</h2>
            <p className="lead">
              Every engagement is scoped to your actual requirements — nothing padded, nothing
              missing.
            </p>
          </div>
          <div className="grid grid--3">
            {d.features.map((f) => (
              <div key={f.title} className="card">
                <div className="card__icon">
                  <Icon name={f.icon} size={21} />
                </div>
                <h3 className="card__title">{f.title}</h3>
                <p className="card__text">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="split split--top">
            <div>
              <span className="eyebrow">What You Get</span>
              <h2 className="h2" style={{ marginBottom: 18 }}>
                Included in Every Project
              </h2>
              <p className="lead" style={{ marginBottom: 28 }}>
                Clear deliverables, agreed before work begins — so you always know exactly what
                is being built and when.
              </p>
              <ul className="checklist">
                {d.includes.map((item) => (
                  <li key={item}>
                    <Icon name="Check" size={17} strokeWidth={2.6} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="card" style={{ padding: 32 }}>
              <span className="eyebrow">Our Process</span>
              <h3 className="h3" style={{ marginBottom: 24 }}>
                From First Call to Launch
              </h3>
              <div style={{ display: 'grid', gap: 22 }}>
                {processSteps.map((step, i) => (
                  <div key={step.title} className="feature">
                    <div
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 9,
                        background: 'var(--navy)',
                        color: '#fff',
                        display: 'grid',
                        placeItems: 'center',
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      {i + 1}
                    </div>
                    <div>
                      <h4 className="feature__title">{step.title}</h4>
                      <p className="feature__text">{step.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/contact" className="btn btn--primary btn--block" style={{ marginTop: 28 }}>
                Start a Conversation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title={d.cta.title}
        text={d.cta.text}
        primary={{ label: d.cta.primary, to: '/contact' }}
        secondary={{ label: d.cta.secondary, to: d.cta.secondary === 'See Our Work' ? '/portfolio' : d.cta.secondary === 'See Hosting Plans' ? '/services/hosting-and-domains' : d.cta.secondary === 'See Marketing Packages' ? '/pricing' : '/pricing' }}
      />
    </>
  )
}