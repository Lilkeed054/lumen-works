import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { whyLumen, processSteps, valueProps } from '../data/Site.js'

export default function About() {
  return (
    <>
      <Seo
        title="About Us — Lumen Works"
        description="Lumen Works is a software development and digital solutions company building websites, business systems, hosting, and digital marketing for businesses."
      />

      <PageHero
        eyebrow="About Lumen Works"
        title="A Technology Partner for Businesses That Want to Grow"
        text="Lumen Works is a software development and digital solutions company. We build websites, custom business systems, hosting solutions, and digital marketing services that help businesses operate better and reach more customers."
        actions={[{ label: 'Work With Us', to: '/contact', variant: 'primary' }]}
      />

      <section className="section">
        <div className="container">
          <div className="split split--top">
            <div>
              <span className="eyebrow">Our Mission</span>
              <h2 className="h2" style={{ marginBottom: 18 }}>
                We build digital solutions that help businesses grow.
              </h2>
              <p className="lead" style={{ marginBottom: 18 }}>
                Too many businesses are held back by websites that do not represent them, systems
                that create extra work instead of removing it, and digital tools nobody maintains.
              </p>
              <p className="lead">
                Our approach is straightforward: understand the business first, choose sensible
                technology, build it properly, and stay available afterwards. We would rather
                deliver something reliable than something impressive that breaks.
              </p>
            </div>

            <div className="card" style={{ padding: 32 }}>
              <span className="eyebrow">At a Glance</span>
              <div style={{ display: 'grid', gap: 26, marginTop: 8 }}>
                <div className="stat-block">
                  <p className="stat-block__label">What We Do</p>
                  <p className="stat-block__value">
                    Websites, business systems, hosting, and digital marketing
                  </p>
                </div>
                <div className="stat-block">
                  <p className="stat-block__label">Who We Serve</p>
                  <p className="stat-block__value">
                    Small businesses, startups, established companies, and international clients
                  </p>
                </div>
                <div className="stat-block">
                  <p className="stat-block__label">How We Work</p>
                  <p className="stat-block__value">
                    Discovery, written scope, staged build, launch, and ongoing support
                  </p>
                </div>
                <div className="stat-block">
                  <p className="stat-block__label">Where We Work</p>
                  <p className="stat-block__value">
                    Based in Zimbabwe, working remotely with clients worldwide
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <SectionHeading
            eyebrow="Our Values"
            title="What We Hold Ourselves To"
            text="These are the standards we apply to every engagement, regardless of project size."
          />
          <div className="grid grid--3">
            {valueProps.map((v) => (
              <div key={v.title} className="card">
                <div className="card__icon">
                  <Icon name={v.icon} size={21} />
                </div>
                <h3 className="card__title">{v.title}</h3>
                <p className="card__text">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="How We Operate"
            title="Technology Built Around Your Business"
            text="We are not interested in technology for its own sake. Everything we build has to earn its place."
          />
          <div className="grid grid--3">
            {whyLumen.map((w) => (
              <div key={w.title} className="feature">
                <div className="feature__icon">
                  <Icon name={w.icon} size={18} />
                </div>
                <div>
                  <h3 className="feature__title">{w.title}</h3>
                  <p className="feature__text">{w.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our Process"
            title="A Clear Process From Idea to Launch"
            text="The same four stages apply whether we are building a five-page website or a full business system."
            center
          />
          <div className="process">
            {processSteps.map((step, i) => (
              <div key={step.title} className="process__step">
                <div className="process__num">{String(i + 1).padStart(2, '0')}</div>
                <div className="process__body">
                  <h3 className="process__title">{step.title}</h3>
                  <p className="process__text">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Let's build something that lasts"
        text="Tell us about your business and what you are trying to achieve. We will tell you honestly how we can help."
        primary={{ label: 'Get in Touch', to: '/contact' }}
        secondary={{ label: 'View Services', to: '/services' }}
      />
    </>
  )
}