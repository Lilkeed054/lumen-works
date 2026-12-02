// IMPORT YOUR IMAGE HERE
import logoImg from "../assets/lumen-logo.png";

const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Web & Software Development",
  "AI Solutions & Automation",
  "Digital Marketing & Brand Management",
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-4">
            <a href="#home" className="brand footer-brand" style={{ display: "inline-block", marginBottom: "20px" }}>
              {/* USING THE ACTUAL IMAGE HERE */}
              <img 
                src={logoImg} 
                alt="Lumen Works" 
                style={{ height: "48px", width: "auto", objectFit: "contain" }} 
              />
            </a>
            <p className="footer-text">
              A full-service digital agency in Zimbabwe, helping businesses establish, improve and
              grow their digital presence through technology, AI and marketing.
            </p>
            <a href="mailto:hello@lumenworks.co.zw" className="footer-mail">
              hello@lumenworks.co.zw
            </a>
          </div>

          <div className="col-6 col-lg-2">
            <h5 className="footer-head">Navigate</h5>
            <ul className="footer-list">
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href}>{n.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h5 className="footer-head">Services</h5>
            <ul className="footer-list">
              {services.map((s) => (
                <li key={s}>
                  <a href="#services">{s}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3">
            <h5 className="footer-head">Follow</h5>
            <ul className="footer-list">
              <li>
                <a href="https://www.linkedin.com/company/lumenworks" target="_blank" rel="noreferrer noopener">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/lumenworks" target="_blank" rel="noreferrer noopener">
                  Instagram
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/lumenworks" target="_blank" rel="noreferrer noopener">
                  Facebook
                </a>
              </li>
            </ul>
            <a href="#contact" className="btn-lw btn-lw-ghost footer-cta">
              Start a Project
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {year} Lumen Works. All rights reserved.</span>
          <span>Harare, Zimbabwe</span>
        </div>
      </div>
    </footer>
  );
}