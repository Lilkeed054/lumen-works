import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { services } from '../data/Site.js'

export default function Services() {
  return (
    <>
      <Seo
        title="Services — Lumen Works"
        description="Website development, custom business systems, hosting and domains, social media marketing, and website maintenance from Lumen Works."
      />

      <PageHero
        eyebrow="Our Services"
        title="Everything You Need to Grow Online"
        text="From custom software to digital marketing, we deliver solutions that help businesses establish, operate, and scale online."
        actions={[
          { label: 'Request a Quote', to: '/contact', variant: 'primary' },
          { label: 'See Pricing', to: '/pricing' },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="grid grid--2">
            {services.map((s) => (
              <article key={s.id} className="card card--flex">
                <div className="card__icon">
                  <Icon name={s.icon} size={21} />
                </div>
                <h2 className="card__title" style={{ fontSize: '1.2rem' }}>
                  {s.title}
                </h2>
                <p className="card__text">{s.desc}</p>
                <ul className="card__list">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="card__footer">
                  <Link to={s.to} className="btn btn--outline">
                    {s.cta}
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Not sure which service you need?"
        text="Describe the problem you are trying to solve and we will point you in the right direction — even if the answer is that you do not need us yet."
        primary={{ label: 'Talk to Us', to: '/contact' }}
        secondary={{ label: 'View Our Work', to: '/portfolio' }}
      />
    </>
  )
}