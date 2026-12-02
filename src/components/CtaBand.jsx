import Magnetic from "./Magnetic";
import { Arrow } from "./Icons";

export default function CtaBand() {
  return (
    <section className="section cta-section">
      <div className="container">
        <div className="cta-band reveal">
          <div className="cta-glow cta-glow-1" />
          <div className="cta-glow cta-glow-2" />
          <div className="cta-inner">
            <span className="eyebrow eyebrow-light">Let&rsquo;s begin</span>
            <h2>Your Next Big Idea Deserves to Be Digital.</h2>
            <p>
              Let&rsquo;s build something meaningful together. Tell us about your business and what
              you want to achieve.
            </p>
            <Magnetic>
              <a href="#contact" className="btn-lw btn-lw-light">
                Start a Project <Arrow size={16} />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}