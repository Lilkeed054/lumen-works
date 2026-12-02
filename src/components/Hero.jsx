import { useEffect, useRef } from "react";
import Magnetic from "./Magnetic";
import { Arrow } from "./Icons";

const line1 = ["Building", "Digital", "Experiences."];
const line2 = ["Empowering", "Business", "Growth."];

const HERO_WORK_IMG =
  "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=200&q=80&auto=format&fit=crop";

export default function Hero() {
  const visualRef = useRef(null);

  useEffect(() => {
    const el = visualRef.current;
    if (!el) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (reduce || !fine) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - (r.left + r.width / 2)) / r.width;
      const y = (e.clientY - (r.top + r.height / 2)) / r.height;
      el.style.setProperty("--px", x.toFixed(3));
      el.style.setProperty("--py", y.toFixed(3));
    };

    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <section id="home" className="hero">
      <div className="container">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <span className="hero-badge">
              <span className="dot" />
              Digital Agency · Zimbabwe · Building for the world
            </span>

            <h1 className="hero-title">
              <span className="hero-line">
                {line1.map((word, i) => (
                  <span className="hero-word" key={word}>
                    <span style={{ animationDelay: `${0.15 + i * 0.09}s` }}>{word}</span>
                  </span>
                ))}
              </span>
              <span className="hero-line hero-line-grad">
                {line2.map((word, i) => (
                  <span className="hero-word" key={word}>
                    <span style={{ animationDelay: `${0.45 + i * 0.09}s` }}>{word}</span>
                  </span>
                ))}
              </span>
            </h1>

            <p className="hero-sub">
              We combine innovative technology, artificial intelligence and creative digital
              strategies to help businesses move forward.
            </p>

            <div className="hero-actions">
              <Magnetic>
                <a href="#services" className="btn-lw btn-lw-primary">
                  Explore Our Services <Arrow size={16} />
                </a>
              </Magnetic>
              <Magnetic strength={0.2}>
                <a href="#contact" className="btn-lw btn-lw-ghost">
                  Start a Project
                </a>
              </Magnetic>
            </div>

            <div className="hero-meta">
              <span>Web &amp; Software</span>
              <span className="sep" />
              <span>AI &amp; Automation</span>
              <span className="sep" />
              <span>Marketing &amp; Brand</span>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-visual" ref={visualRef}>
              <div className="orb orb-1" />
              <div className="orb orb-2" />
              <div className="orb orb-3" />

              <div className="glass-stage">
                <div className="ring ring-1" />
                <div className="ring ring-2" />
                <div className="stage-core">
                  <svg viewBox="0 0 34 34" fill="none" aria-hidden="true">
                    <defs>
                      <linearGradient id="hero-mark" x1="2" y1="2" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#38BDF8" />
                        <stop offset="1" stopColor="#1261D6" />
                      </linearGradient>
                    </defs>
                    <rect width="34" height="34" rx="10" fill="url(#hero-mark)" />
                    <path d="M12 10v14h9" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="22.5" cy="11.5" r="2.2" fill="#fff" />
                  </svg>
                </div>
              </div>

              <div className="float-card fc-1">
                <span className="fc-dot" /> Web &amp; Software
              </div>
              <div className="float-card fc-2">
                <span className="fc-dot fc-dot-sky" /> AI Automation
              </div>

              <div className="float-card float-card-work fc-3">
                <div className="fc-work-img">
                  <img
                    src={HERO_WORK_IMG}
                    alt="Tatra Fashions featured work preview"
                    loading="lazy"
                  />
                </div>
                <div className="fc-work-text">
                  <small>Featured work</small>
                  <strong>Tatra Fashions</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}