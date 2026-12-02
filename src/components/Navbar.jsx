import { useEffect, useState } from "react";
import { Arrow } from "./Icons";
// IMPORT YOUR IMAGE HERE
import logoImg from "../assets/lumen-logo.png"; 

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`nav-shell ${scrolled ? "scrolled" : ""}`}>
      <div className="container">
        <div className="nav-inner">
          <a href="#home" className="brand" onClick={() => setOpen(false)}>
            {/* USING THE ACTUAL IMAGE HERE */}
            <img 
              src={logoImg} 
              alt="Lumen Works" 
              style={{ height: "42px", width: "auto", objectFit: "contain" }} 
            />
          </a>

          <nav className="nav-links d-none d-lg-flex" aria-label="Primary">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="nav-link-lw">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="d-flex align-items-center gap-2">
            <a href="#contact" className="btn-lw btn-lw-primary nav-cta d-none d-sm-inline-flex">
              Let&rsquo;s Talk <Arrow size={15} />
            </a>
            <button
              type="button"
              className={`nav-toggle d-lg-none ${open ? "open" : ""}`}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      <div className={`mobile-menu ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="mobile-menu-inner">
          {links.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className="mobile-link"
              style={{ transitionDelay: `${0.06 * i + 0.1}s` }}
              onClick={() => setOpen(false)}
            >
              <span>{l.label}</span>
              <Arrow size={18} />
            </a>
          ))}
          <a
            href="#contact"
            className="btn-lw btn-lw-primary justify-content-center mt-4"
            style={{ transitionDelay: "0.4s" }}
            onClick={() => setOpen(false)}
          >
            Start a Project <Arrow size={15} />
          </a>
          <p className="mobile-foot">Harare, Zimbabwe · hello@lumenworks.co.zw</p>
        </div>
      </div>
    </header>
  );
}