import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Icon from '../components/Icon.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import {
  services,
  valueProps,
  processSteps,
  whyLumen,
  projects,
  faqs,
  expectations,
} from '../data/Site.js'

export default function Home() {
  return (
    <>
      <Seo
        title="Lumen Works — Modern Websites. Powerful Systems. Real Results."
        description="Lumen Works builds modern websites, custom business systems, reliable hosting, and strategic social media marketing that help businesses grow."
      />

      {/* ============ HERO ============ */}
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <span className="eyebrow">We Build. You Grow.</span>
            <h1 className="display">
              Modern Websites. Powerful Systems. <span className="accent">Real Results.</span>
            </h1>
            <p className="lead" style={{ marginTop: 24, maxWidth: 520 }}>
              Lumen Works helps businesses grow through custom websites, business systems,
              reliable hosting, and strategic digital marketing.
            </p>

            <div className="hero__actions">
              <Link to="/contact" className="btn btn--primary btn--lg">
                Get a Free Consultation
              </Link>
              <Link to="/portfolio" className="btn btn--outline btn--lg">
                View Our Work
              </Link>
            </div>

            <div className="hero__highlights">
              <div className="hero__highlight">
                <Icon name="Check" size={17} strokeWidth={2.8} />
                <span>Custom Websites &amp; Web Applications</span>
              </div>
              <div className="hero__highlight">
                <Icon name="Check" size={17} strokeWidth={2.8} />
                <span>Reliable Hosting &amp; Domain Services</span>
              </div>
              <div className="hero__highlight">
                <Icon name="Check" size={17} strokeWidth={2.8} />
                <span>Social Media Marketing &amp; Management</span>
              </div>
            </div>
          </div>

          <div className="mockup" aria-hidden="true">
            <div className="mockup__window">
              <div className="mockup__bar">
                <span className="mockup__dot mockup__dot--red" />
                <span className="mockup__dot" />
                <span className="mockup__dot" />
                <span className="mockup__url" />
              </div>
              <div className="mockup__body">
                <div className="mockup__side">
                  <div className="mockup__side-logo" />
                  <span className="mockup__side-item" />
                  <span className="mockup__side-item" />
                  <span className="mockup__side-item" />
                  <span className="mockup__side-item" />
                  <span className="mockup__side-item" />
                </div>
                <div className="mockup__main">
                  <div className="mockup__kpis">
                    <div className="mockup__kpi">
                      <span />
                      <strong>Orders</strong>
                    </div>
                    <div className="mockup__kpi mockup__kpi--accent">
                      <span />
                      <strong>Revenue</strong>
                    </div>
                    <div className="mockup__kpi">
                      <span />
                      <strong>Stock</strong>
                    </div>
                  </div>
                  <div className="mockup__chart">
                    <div className="mockup__bar-col" style={{ height: '45%' }} />
                    <div className="mockup__bar-col" style={{ height: '68%' }} />
                    <div className="mockup__bar-col" style={{ height: '38%' }} />
                    <div className="mockup__bar-col mockup__bar-col--accent" style={{ height: '88%' }} />
                    <div className="mockup__bar-col" style={{ height: '58%' }} />
                    <div className="mockup__bar-col" style={{ height: '74%' }} />
                    <div className="mockup__bar-col" style={{ height: '50%' }} />
                  </div>
                </div>
              </div>
            </div>

            <div className="mockup__phone">
              <div className="mockup__phone-screen">
                <div className="mockup__phone-notch" />
                <span className="mockup__phone-title">Dashboard</span>
                <div className="mockup__phone-line mockup__phone-line--wide" />
                <div className="mockup__phone-line mockup__phone-line--mid" />
                <div className="mockup__phone-line mockup__phone-line--wide" />
                <div className="mockup__phone-card" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ VALUE PROPOSITION ============ */}
      <section className="section section--sm section--border-top">
        <div className="container">
          <SectionHeading
            eyebrow="Why Lumen Works"
            title="A Technology Partner, Not Just a Vendor"
            text="We focus on the parts of digital work that actually affect your business — clarity, reliability, and solutions that keep working after launch."
          />
          <div className="grid grid--3">
            {valueProps.map((v) => (
              <div key={v.title} className="feature">
                <div className="feature__icon">
                  <Icon name={v.icon} size={18} />
                </div>
                <div>
                  <h3 className="feature__title">{v.title}</h3>
                  <p className="feature__text">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SERVICES ============ */}
      <section className="section section--light">
        <div className="container">
          <SectionHeading
            eyebrow="Our Services"
            title="Everything You Need to Grow Online"
            text="From custom software to digital marketing, we deliver solutions that help businesses establish, operate, and scale online."
          />
          <div className="grid grid--3">
            {services.map((s) => (
              <article key={s.id} className="card card--flex">
                <div className="card__icon">
                  <Icon name={s.icon} size={21} />
                </div>
                <h3 className="card__title">{s.title}</h3>
                <p className="card__text">{s.desc}</p>
                <ul className="card__list">
                  {s.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="card__footer">
                  <Link to={s.to} className="link-arrow">
                    {s.cta} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ PORTFOLIO PREVIEW ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Our Work"
            title="Turning Ideas Into Digital Solutions"
            text="A selection of live projects that show how we approach websites, systems, and digital marketing."
          />
          <div className="grid grid--3">
            {projects.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
          <div style={{ marginTop: 44 }}>
            <Link to="/portfolio" className="btn btn--outline btn--lg">
              View All Projects
            </Link>
          </div>
        </div>
      </section>

      {/* ============ PROCESS ============ */}
      <section className="section section--light">
        <div className="container">
          <SectionHeading
            eyebrow="How We Work"
            title="A Clear Process From Idea to Launch"
            text="No mystery, no long silences. You always know what stage your project is at."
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

      {/* ============ WHY LUMEN WORKS (DARK) ============ */}
      <section className="section section--dark">
        <div className="container">
          <SectionHeading
            eyebrow="The Lumen Standard"
            title="Technology Built Around Your Business"
            text="We measure success by whether your business runs better — not by how clever the code looks."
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

      {/* ============ PRICING PREVIEW ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Pricing"
            title="Solutions for Different Business Needs"
            text="Every project is quoted individually so you only pay for what you actually need."
          />
          <div className="grid grid--3">
            {[
              {
                name: 'Starter',
                for: 'For individuals and small businesses that need a professional online presence.',
                items: [
                  'Focused multi-page website',
                  'Mobile-responsive build',
                  'Contact form integration',
                  'Basic SEO setup',
                  'Launch support',
                ],
              },
              {
                name: 'Business',
                for: 'For growing businesses that need additional pages, integrations, and advanced functionality.',
                items: [
                  'Larger website with more pages',
                  'E-commerce or booking features',
                  'Third-party integrations',
                  'Analytics configuration',
                  'Priority support window',
                ],
                featured: true,
              },
              {
                name: 'Custom',
                for: 'For organizations requiring bespoke software, business systems, integrations, or specialized functionality.',
                items: [
                  'Custom systems development',
                  'Requirements and specification',
                  'API and data integrations',
                  'Staff training and handover',
                  'Ongoing support agreement',
                ],
              },
            ].map((plan) => (
              <div key={plan.name} className={`plan ${plan.featured ? 'plan--featured' : ''}`}>
                {plan.featured && <span className="plan__flag">Most Common</span>}
                <p className="plan__name">{plan.name}</p>
                <p className="plan__price">Request a Quote</p>
                <p className="plan__for">{plan.for}</p>
                <ul className="plan__list">
                  {plan.items.map((item) => (
                    <li key={item}>
                      <Icon name="Check" size={15} strokeWidth={2.8} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="plan__cta">
                  <Link
                    to="/contact"
                    className={`btn btn--block ${plan.featured ? 'btn--primary' : 'btn--outline'}`}
                  >
                    Request a Quote
                  </Link>
                </div>
                <p className="plan__note">
                  Final price confirmed after a short discovery conversation. Hosting and ongoing
                  maintenance are quoted separately.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHAT YOU CAN EXPECT ============ */}
      <section className="section section--light">
        <div className="container">
          <SectionHeading
            eyebrow="Working With Us"
            title="What You Can Expect"
            text="We are building our client base and will publish genuine testimonials as they are collected. Until then, here is exactly what we commit to."
            center
          />
          <div className="grid grid--4">
            {expectations.map((e) => (
              <div key={e.title} className="card">
                <div className="card__icon">
                  <Icon name={e.icon} size={21} />
                </div>
                <h3 className="card__title">{e.title}</h3>
                <p className="card__text">{e.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ ============ */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="FAQ"
            title="Questions, Answered"
            text="The things clients usually ask before starting a project."
            center
          />
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <CtaBand />
    </>
  )
}