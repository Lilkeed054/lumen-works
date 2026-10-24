import { useState } from 'react'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'
import CtaBand from '../components/CtaBand.jsx'

const categories = {
  website: {
    label: 'Website Development',
    note: 'Website pricing depends on page count, features, and content readiness. Every project is quoted individually after a short discovery conversation.',
    plans: [
      {
        name: 'Starter',
        price: 'Request a Quote',
        for: 'For individuals and small businesses that need a professional online presence.',
        includes: [
          'Up to 5 core pages',
          'Mobile-responsive build',
          'Contact form integration',
          'Basic SEO setup (titles, descriptions, sitemap)',
          'Launch support',
        ],
        excludes: ['E-commerce functionality', 'Custom integrations', 'Copywriting'],
        delivery: 'Typically 2–4 weeks from approved content',
      },
      {
        name: 'Business',
        price: 'Request a Quote',
        for: 'For growing businesses that need additional pages, integrations, and advanced functionality.',
        featured: true,
        includes: [
          'Up to 12 pages',
          'E-commerce or booking functionality',
          'Third-party integrations',
          'Analytics configuration',
          'Priority support window',
        ],
        excludes: ['Custom software development', 'Ongoing content management'],
        delivery: 'Typically 4–8 weeks from approved content',
      },
      {
        name: 'Custom',
        price: 'Request a Quote',
        for: 'For organizations requiring bespoke functionality, integrations, or specialized requirements.',
        includes: [
          'Bespoke feature development',
          'Complex integrations and APIs',
          'Custom design system',
          'Staff training and handover',
          'Support agreement',
        ],
        excludes: ['Third-party licence fees'],
        delivery: 'Confirmed after requirements gathering',
      },
    ],
  },
  systems: {
    label: 'Custom Systems',
    note: 'Systems are always quoted individually. Pricing depends on the number of modules, user roles, integrations, and reporting requirements.',
    plans: [
      {
        name: 'Focused Module',
        price: 'Request a Quote',
        for: 'A single, well-defined system module that solves one specific operational problem.',
        includes: [
          'Requirements workshop',
          'Single module build',
          'User roles and permissions',
          'Basic reporting',
          'Deployment and handover',
        ],
        excludes: ['Integrations with existing software'],
        delivery: 'Confirmed after requirements gathering',
      },
      {
        name: 'Business System',
        price: 'Request a Quote',
        for: 'A multi-module system covering core operations such as stock, sales, and reporting.',
        featured: true,
        includes: [
          'Full requirements specification',
          'Multiple modules',
          'Role-based access',
          'Dashboards and reporting',
          'Staff training',
        ],
        excludes: ['Hardware procurement', 'Third-party subscription fees'],
        delivery: 'Confirmed after requirements gathering',
      },
      {
        name: 'Enterprise / Custom',
        price: 'Request a Quote',
        for: 'Large-scale or highly specialized systems with complex integrations and workflows.',
        includes: [
          'Detailed technical specification',
          'Complex integrations',
          'Advanced reporting and automation',
          'Staged rollout plan',
          'Ongoing support agreement',
        ],
        excludes: ['Licensing for third-party platforms'],
        delivery: 'Defined per project phase',
      },
    ],
  },
  hosting: {
    label: 'Hosting & Domains',
    note: 'Hosting is provided through established third-party providers. Exact specifications, storage, bandwidth, and renewal pricing are confirmed before purchase so you know precisely what you are getting.',
    plans: [
      {
        name: 'Starter Hosting',
        price: 'Request a Quote',
        for: 'For simple websites and portfolios with modest traffic.',
        includes: [
          'Hosting setup and configuration',
          'Domain connection and DNS',
          'SSL certificate setup',
          'Basic backup configuration',
          'Renewal reminders',
        ],
        excludes: ['Business email accounts', 'Managed updates'],
        delivery: 'Set up within a few business days',
      },
      {
        name: 'Business Hosting',
        price: 'Request a Quote',
        for: 'For business websites that require additional resources and support.',
        featured: true,
        includes: [
          'Hosting setup and configuration',
          'Domain and DNS management',
          'SSL configuration',
          'Business email setup',
          'Scheduled backups',
        ],
        excludes: ['Custom software hosting requirements'],
        delivery: 'Set up within a few business days',
      },
      {
        name: 'Advanced Hosting',
        price: 'Request a Quote',
        for: 'For more demanding websites and applications, subject to provider capabilities.',
        includes: [
          'Higher-resource hosting setup',
          'Domain and DNS management',
          'SSL configuration',
          'Enhanced backup policy',
          'Migration support',
        ],
        excludes: ['Dedicated infrastructure beyond provider limits'],
        delivery: 'Confirmed after technical review',
      },
    ],
  },
  social: {
    label: 'Social Media Marketing',
    note: 'Management fees cover strategy, content creation, scheduling, and reporting. Advertising spend is billed separately and paid directly to the platform. Marketing results are not guaranteed.',
    plans: [
      {
        name: 'Basic',
        price: 'Request a Quote',
        for: 'For businesses beginning their social media journey.',
        includes: [
          'Monthly content calendar',
          'Agreed number of posts per month',
          'Basic graphic design',
          'Caption writing',
          'Monthly summary report',
        ],
        excludes: ['Paid advertising management', 'Community management'],
        delivery: 'Calendar approved before the first posting month',
      },
      {
        name: 'Growth',
        price: 'Request a Quote',
        for: 'For businesses needing consistent content and active account management.',
        featured: true,
        includes: [
          'Monthly content calendar',
          'Higher posting frequency',
          'Custom graphic design',
          'Caption writing and hashtags',
          'Community management',
          'Monthly performance report',
        ],
        excludes: ['Advertising spend'],
        delivery: 'Calendar approved before the first posting month',
      },
      {
        name: 'Premium',
        price: 'Request a Quote',
        for: 'For businesses needing a broader, more comprehensive marketing service.',
        includes: [
          'Full content strategy',
          'High posting frequency',
          'Premium graphic design',
          'Community management',
          'Paid campaign management',
          'Detailed monthly reporting',
        ],
        excludes: ['Advertising spend', 'Photography and video production'],
        delivery: 'Strategy approved before the first posting month',
      },
    ],
  },
  maintenance: {
    label: 'Maintenance & Support',
    note: 'Maintenance plans are billed monthly or annually. Emergency work outside a plan is quoted separately.',
    plans: [
      {
        name: 'Essential',
        price: 'Request a Quote',
        for: 'For websites that need occasional updates and monitoring.',
        includes: [
          'Software and dependency updates',
          'Uptime monitoring',
          'Monthly backup verification',
          'Email support',
        ],
        excludes: ['Content changes beyond the included allowance'],
        delivery: 'Ongoing monthly service',
      },
      {
        name: 'Standard',
        price: 'Request a Quote',
        for: 'For active business websites with regular content changes.',
        featured: true,
        includes: [
          'Everything in Essential',
          'Agreed monthly content change allowance',
          'Bug fixes',
          'Performance checks',
          'Priority email and WhatsApp support',
        ],
        excludes: ['New feature development'],
        delivery: 'Ongoing monthly service',
      },
      {
        name: 'Priority',
        price: 'Request a Quote',
        for: 'For business-critical websites and systems requiring fast response.',
        includes: [
          'Everything in Standard',
          'Faster response targets',
          'Scheduled health reports',
          'Quarterly improvement review',
          'Priority scheduling for new work',
        ],
        excludes: ['Major feature builds'],
        delivery: 'Ongoing monthly service',
      },
    ],
  },
}

const tabs = Object.keys(categories)

export default function Pricing() {
  const [active, setActive] = useState('website')
  const cat = categories[active]

  return (
    <>
      <Seo
        title="Pricing & Packages — Lumen Works"
        description="Transparent pricing categories for website development, custom systems, hosting, social media marketing, and website maintenance."
      />

      <PageHero
        eyebrow="Pricing"
        title="Clear Pricing, Quoted Properly"
        text="We do not publish fixed prices for work we have not scoped. Instead, every project is quoted individually so you know exactly what you are paying for before anything begins."
        actions={[{ label: 'Request a Quote', to: '/contact', variant: 'primary' }]}
      />

      <section className="section">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 44,
              borderBottom: '1px solid var(--border)',
              paddingBottom: 20,
            }}
          >
            {tabs.map((key) => (
              <button
                key={key}
                onClick={() => setActive(key)}
                className={`btn ${active === key ? 'btn--secondary' : 'btn--outline'}`}
              >
                {categories[key].label}
              </button>
            ))}
          </div>

          <div className="notice" style={{ marginBottom: 40, maxWidth: 820 }}>
            <Icon name="Info" size={18} />
            <span>{cat.note}</span>
          </div>

          <div className="grid grid--3">
            {cat.plans.map((plan) => (
              <div key={plan.name} className={`plan ${plan.featured ? 'plan--featured' : ''}`}>
                {plan.featured && <span className="plan__flag">Most Common</span>}
                <p className="plan__name">{plan.name}</p>
                <p className="plan__price">{plan.price}</p>
                <p className="plan__for">{plan.for}</p>

                <p
                  style={{
                    fontSize: '0.7rem',
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                    color: 'var(--muted)',
                    marginBottom: 12,
                  }}
                >
                  Included
                </p>
                <ul className="plan__list">
                  {plan.includes.map((item) => (
                    <li key={item}>
                      <Icon name="Check" size={15} strokeWidth={2.8} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {plan.excludes && (
                  <>
                    <p
                      style={{
                        fontSize: '0.7rem',
                        fontWeight: 700,
                        letterSpacing: '0.1em',
                        textTransform: 'uppercase',
                        color: 'var(--muted)',
                        margin: '4px 0 12px',
                      }}
                    >
                      Not Included
                    </p>
                    <ul className="plan__list" style={{ marginBottom: 22 }}>
                      {plan.excludes.map((item) => (
                        <li key={item} className="muted">
                          <Icon name="X" size={15} strokeWidth={2.4} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}

                <div className="plan__cta">
                  <Link
                    to="/contact"
                    className={`btn btn--block ${plan.featured ? 'btn--primary' : 'btn--outline'}`}
                  >
                    Request a Quote
                  </Link>
                </div>
                <p className="plan__note">
                  <strong style={{ color: 'var(--slate)' }}>Delivery:</strong> {plan.delivery}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--light">
        <div className="container">
          <div className="prose" style={{ maxWidth: 820 }}>
            <h2 style={{ marginTop: 0 }}>Payment &amp; Renewal Terms</h2>
            <ul>
              <li>
                Project work is typically split into a deposit before work begins and the balance
                on completion, with milestone payments for larger projects.
              </li>
              <li>
                Recurring services — hosting, maintenance, and social media management — are billed
                monthly or annually in advance.
              </li>
              <li>
                Renewal prices for domains and hosting are confirmed before purchase, since they
                are set by the underlying provider.
              </li>
              <li>
                Third-party costs such as domain registration, advertising spend, and premium
                software licences are passed through at cost unless stated otherwise.
              </li>
              <li>
                Out-of-scope work is quoted and approved in writing before it is carried out.
              </li>
            </ul>
            <p>
              Full details are set out in our{' '}
              <Link to="/terms-of-service">Terms of Service</Link>.
            </p>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ready for an exact number?"
        text="Send us your requirements and we will prepare a written scope, timeline, and quote."
        primary={{ label: 'Request a Quote', to: '/contact' }}
        secondary={{ label: 'Explore Services', to: '/services' }}
      />
    </>
  )
}