import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import { company } from '../data/Site.js'

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy — Lumen Works"
        description="How Lumen Works collects, uses, and protects information submitted through this website."
      />

      <PageHero eyebrow="Legal" title="Privacy Policy" text="Last updated: January 2025" />

      <section className="section">
        <div className="container">
          <div className="prose">
            <p>
              This policy explains what information {company.name} collects through this website,
              why we collect it, and how it is handled. We keep this deliberately short and
              readable.
            </p>

            <h2>Information We Collect</h2>
            <p>We only collect information you choose to provide:</p>
            <ul>
              <li>
                <strong>Enquiry details</strong> — your name, business name, email address, phone
                or WhatsApp number, service interest, budget range, timeline, and project
                description submitted through our contact form.
              </li>
              <li>
                <strong>Direct correspondence</strong> — messages you send us by email, WhatsApp, or
                other channels.
              </li>
              <li>
                <strong>Basic analytics</strong> — aggregated, non-identifying information about how
                visitors use the site, where analytics are enabled.
              </li>
            </ul>

            <h2>How We Use It</h2>
            <ul>
              <li>To respond to your enquiry and prepare a quote.</li>
              <li>To communicate about a project you have engaged us for.</li>
              <li>To improve the structure and content of this website.</li>
              <li>To meet legal or accounting obligations where applicable.</li>
            </ul>
            <p>
              We do not sell your information, and we do not add you to marketing lists without your
              explicit consent.
            </p>

            <h2>Third-Party Services</h2>
            <p>
              This website may use third-party services to operate — for example a form delivery
              provider to receive enquiries, or an analytics provider to understand site usage.
              These providers process data on our behalf under their own privacy terms. Where a
              provider stores data outside your country, that transfer is governed by their terms.
            </p>

            <h2>Data Retention</h2>
            <p>
              Enquiry information is retained only as long as needed to respond and, where a project
              proceeds, for the duration of the working relationship and any period required for
              record-keeping. You may request deletion of your enquiry data at any time.
            </p>

            <h2>Security</h2>
            <p>
              This website is served over HTTPS. Enquiry data is transmitted securely and access is
              limited to those who need it to respond to you. No system is perfectly secure, but we
              take reasonable and proportionate steps to protect information.
            </p>

            <h2>Your Rights</h2>
            <p>You may ask us to:</p>
            <ul>
              <li>Confirm what information we hold about you.</li>
              <li>Correct information that is inaccurate.</li>
              <li>Delete information we no longer need to retain.</li>
              <li>Withdraw consent for future contact.</li>
            </ul>

            <h2>Cookies</h2>
            <p>
              This website does not set advertising or tracking cookies. If analytics are enabled,
              they are configured to collect aggregated usage data rather than to identify
              individuals.
            </p>

            <h2>Contact</h2>
            <p>
              Questions about this policy can be sent to{' '}
              <a href={`mailto:${company.email}`}>{company.email}</a>. See also our{' '}
              <Link to="/terms-of-service">Terms of Service</Link>.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}