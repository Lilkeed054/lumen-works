import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'
import { company, whatsappLink, instagramLink, serviceLinks } from '../data/Site.js'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <Link to="/" className="logo">
              <span className="logo__mark">
                LW<span>.</span>
              </span>
              <span className="logo__text">
                <span className="logo__name">LUMEN WORKS</span>
                <span className="logo__tag">Websites. Systems. Growth.</span>
              </span>
            </Link>
            <p className="footer__desc">
              We build digital solutions that help businesses grow — websites, business
              systems, hosting, and digital marketing.
            </p>
            <div className="footer__socials">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social"
                aria-label="WhatsApp"
              >
                <Icon name="MessageCircle" size={17} />
              </a>
              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social"
                aria-label="Instagram"
              >
                <Icon name="Instagram" size={17} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="footer__title">Company</h4>
            <ul className="footer__list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/portfolio">Our Work</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/blog">Blog</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__title">Services</h4>
            <ul className="footer__list">
              {serviceLinks.map((s) => (
                <li key={s.to}>
                  <Link to={s.to}>{s.label}</Link>
                </li>
              ))}
              <li><Link to="/contact">Maintenance &amp; Support</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="footer__title">Get in Touch</h4>
            <div className="footer__contact">
              <span className="footer__contact-item">
                <Icon name="Mail" size={16} />
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </span>
              <span className="footer__contact-item">
                <Icon name="MessageCircle" size={16} />
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer">
                  Chat on WhatsApp
                </a>
              </span>
              <span className="footer__contact-item">
                <Icon name="Instagram" size={16} />
                <a href={instagramLink} target="_blank" rel="noopener noreferrer">
                  @{company.instagram}
                </a>
              </span>
              <span className="footer__contact-item">
                <Icon name="MapPin" size={16} />
                <span>{company.location}</span>
              </span>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            © {year} {company.name}. All rights reserved.
          </span>
          <div className="footer__bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-of-service">Terms of Service</Link>
            <Link to="/contact">Request a Quote</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}