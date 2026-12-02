const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1100&q=80&auto=format&fit=crop";

const values = [
  {
    title: "Clarity first",
    text: "We design and build with intention. Every element should earn its place and serve the business goal behind it.",
  },
  {
    title: "Technology with purpose",
    text: "We use modern tools, AI and automation where they genuinely improve outcomes — never for the sake of novelty.",
  },
  {
    title: "Long-term partnership",
    text: "We build systems and relationships designed to keep growing long after launch day.",
  },
];

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6">
            <span className="eyebrow reveal">About Lumen Works</span>
            <h2 className="section-title reveal" style={{ "--d": "0.06s" }}>
              A digital partner built for the way modern businesses grow.
            </h2>
            <p className="about-lead reveal mt-4" style={{ "--d": "0.12s" }}>
              Lumen Works is a full-service digital agency based in Zimbabwe. We help businesses
              establish, improve and grow their digital presence through technology, artificial
              intelligence and digital marketing.
            </p>
            <p className="about-body reveal" style={{ "--d": "0.18s" }}>
              We combine creativity, technology and strategic thinking to deliver digital solutions
              that solve real business problems and create real opportunities for growth. We are
              building a long-term digital agency — not a freelance web development brand — with the
              standards, systems and support that serious businesses expect.
            </p>
          </div>

          <div className="col-lg-6">
            <div className="about-image-wrap reveal" style={{ "--d": "0.1s" }}>
              <img
                src={ABOUT_IMAGE}
                alt="Lumen Works team collaborating on a digital project in Harare"
                loading="lazy"
              />
              <div className="about-image-badge">
                <span>Based in</span>
                <strong>Harare, Zimbabwe</strong>
              </div>
            </div>
          </div>
        </div>

        <div className="row g-4 mt-5">
          <div className="col-md-6">
            <div className="mv-card reveal" style={{ "--d": "0.05s" }}>
              <span className="mv-tag">Mission</span>
              <h3>To make world-class digital capability accessible to ambitious businesses.</h3>
              <p>
                We build websites, software, AI systems and brands that help organisations operate
                better, reach further and compete with confidence.
              </p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="mv-card reveal" style={{ "--d": "0.12s" }}>
              <span className="mv-tag">Vision</span>
              <h3>To become Africa&rsquo;s most trusted digital studio — and a global one.</h3>
              <p>
                Starting in Zimbabwe and expanding internationally, we are building a team and a
                body of work that stands alongside the best digital companies in the world.
              </p>
            </div>
          </div>
        </div>

        <div className="row g-4 mt-4">
          {values.map((v, i) => (
            <div className="col-md-4" key={v.title}>
              <div className="value-card reveal" style={{ "--d": `${0.06 * i + 0.05}s` }}>
                <span className="value-num">0{i + 1}</span>
                <h4>{v.title}</h4>
                <p>{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}