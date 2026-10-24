import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import { company } from '../data/Site.js'

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Service — Lumen Works"
        description="The terms that apply to using the Lumen Works website and engaging Lumen Works for services."
      />

      <PageHero eyebrow="Legal" title="Terms of Service" text="Last updated: January 2025" />

      <section className="section">
        <div className="container">
          <div className="prose">
            <p>
              These terms apply to your use of this website and to services provided by{' '}
              {company.name}. By using the site or engaging us for work, you agree to them.
            </p>

            <h2>Use of This Website</h2>
            <ul>
              <li>
                The content on this site is provided for general information. It does not constitute
                a binding offer, and pricing shown as "Request a Quote" is not a fixed price.
              </li>
              <li>
                You agree not to misuse the site, attempt to gain unauthorised access, or submit
                false or malicious information through our forms.
              </li>
              <li>
                All text, design, and code on this site remain the property of {company.name}{' '}
                unless stated otherwise.
              </li>
            </ul>

            <h2>Project Engagements</h2>
            <p>
              Every project is governed by a written scope and quote agreed before work begins. The
              following general terms apply unless the written agreement states otherwise:
            </p>
            <ul>
              <li>
                <strong>Deposits.</strong> Project work typically requires a deposit before
                development begins, with the balance due on completion or at agreed milestones.
              </li>
              <li>
                <strong>Scope.</strong> Work outside the agreed scope is quoted separately and
                approved in writing before it is carried out.
              </li>
              <li>
                <strong>Client responsibilities.</strong> Timely provision of content, feedback, and
                approvals. Delays in these areas may shift delivery dates.
              </li>
              <li>
                <strong>Revisions.</strong> The number of design or content revision rounds is stated
                in the quote. Additional rounds may be charged.
              </li>
              <li>
                <strong>Third-party costs.</strong> Domain registration, hosting, advertising spend,
                and software licences are charged at cost or billed directly to you.
              </li>
            </ul>

            <h2>Recurring Services</h2>
            <ul>
              <li>
                Hosting, maintenance, and social media management are billed monthly or annually in
                advance.
              </li>
              <li>
                Renewal pricing for domains and hosting is set by the underlying provider and is
                confirmed to you before purchase.
              </li>
              <li>
                Recurring services may be cancelled with reasonable written notice. Fees already
                paid for a completed period are not refunded.
              </li>
            </ul>

            <h2>Ownership and Handover</h2>
            <p>
              On full payment, you own the custom design and content produced specifically for your
              project. We retain the right to reuse underlying code, libraries, and techniques that
              are not specific to your business. Third-party components remain subject to their own
              licences.
            </p>

            <h2>No Guarantee of Results</h2>
            <p>
              We do not guarantee specific search rankings, traffic levels, sales figures, or
              marketing outcomes. We commit to competent, professional work and clear reporting —
              not to results that depend on factors outside our control.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              To the extent permitted by law, our liability arising from any engagement is limited to
              the fees paid for the specific service in question. We are not liable for indirect or
              consequential losses.
            </p>

            <h2>Availability</h2>
            <p>
              Hosting and third-party services are provided by external providers. While we select
              reputable providers and configure them carefully, we cannot guarantee uninterrupted
              availability of third-party infrastructure.
            </p>

            <h2>Changes to These Terms</h2>
            <p>
              We may update these terms as our services evolve. The version published on this page
              applies from its stated update date.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about these terms can be sent to{' '}
              <a href={`mailto:${company.email}`}>{company.email}</a>. See also our{' '}
              <Link to="/privacy-policy">Privacy Policy</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}