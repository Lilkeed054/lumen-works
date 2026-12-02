import { Arrow } from "./Icons";

const WebArt = () => (
  <svg viewBox="0 0 400 300" className="svc-art" role="img" aria-label="Website interface illustration">
    <defs>
      <linearGradient id="web-grad" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#1261D6" />
        <stop offset="1" stopColor="#38BDF8" />
      </linearGradient>
    </defs>
    <rect x="30" y="34" width="340" height="232" rx="18" fill="#fff" stroke="rgba(18,97,214,.16)" />
    <path d="M30 70h340" stroke="rgba(18,97,214,.16)" />
    <circle cx="54" cy="52" r="4.5" fill="#38BDF8" />
    <circle cx="70" cy="52" r="4.5" fill="#BAE6FD" />
    <circle cx="86" cy="52" r="4.5" fill="#EAF5FF" stroke="#BAE6FD" />
    <rect x="56" y="96" width="158" height="12" rx="6" fill="url(#web-grad)" opacity=".9" />
    <rect x="56" y="120" width="112" height="10" rx="5" fill="#BAE6FD" />
    <rect x="56" y="150" width="132" height="86" rx="12" fill="#EAF5FF" />
    <rect x="204" y="150" width="142" height="36" rx="10" fill="#EAF5FF" />
    <rect x="204" y="196" width="142" height="36" rx="10" fill="#EAF5FF" />
    <rect x="234" y="238" width="112" height="0" rx="13" fill="#1261D6" />
    <rect x="56" y="246" width="132" height="0" rx="8" fill="#BAE6FD" />
  </svg>
);

const AiArt = () => (
  <svg viewBox="0 0 400 300" className="svc-art" role="img" aria-label="AI network illustration">
    <defs>
      <linearGradient id="ai-grad" x1="0" y1="0" x2="1" y2="1">
        <stop stopColor="#1261D6" />
        <stop offset="1" stopColor="#38BDF8" />
      </linearGradient>
    </defs>
    <g stroke="#1261D6" strokeOpacity=".22" strokeWidth="1.6">
      <path d="M200 150 110 78M200 150 292 78M200 150 108 224M200 150 292 224M200 150 200 56M200 150 200 248" />
    </g>
    <circle cx="200" cy="150" r="36" fill="url(#ai-grad)" />
    <circle cx="200" cy="150" r="18" fill="#fff" opacity=".92" />
    <circle cx="200" cy="150" r="7" fill="#1261D6" />
    <g fill="#fff" stroke="#BAE6FD" strokeWidth="2">
      <circle cx="110" cy="78" r="13" />
      <circle cx="292" cy="78" r="13" />
      <circle cx="108" cy="224" r="13" />
      <circle cx="292" cy="224" r="13" />
      <circle cx="200" cy="56" r="11" />
      <circle cx="200" cy="248" r="11" />
    </g>
    <circle cx="292" cy="78" r="5" fill="#1261D6" className="pulse-dot" />
    <circle cx="108" cy="224" r="5" fill="#38BDF8" className="pulse-dot pulse-2" />
  </svg>
);

const MarketingArt = () => (
  <svg viewBox="0 0 400 300" className="svc-art" role="img" aria-label="Marketing growth illustration">
    <defs>
      <linearGradient id="mkt-grad" x1="0" y1="1" x2="0" y2="0">
        <stop stopColor="#BAE6FD" />
        <stop offset="1" stopColor="#38BDF8" />
      </linearGradient>
      <linearGradient id="mkt-line" x1="0" y1="0" x2="1" y2="0">
        <stop stopColor="#1261D6" />
        <stop offset="1" stopColor="#38BDF8" />
      </linearGradient>
    </defs>
    <rect x="34" y="40" width="332" height="220" rx="18" fill="#fff" stroke="rgba(18,97,214,.16)" />
    <rect x="72" y="176" width="34" height="56" rx="8" fill="url(#mkt-grad)" />
    <rect x="126" y="150" width="34" height="82" rx="8" fill="url(#mkt-grad)" />
    <rect x="180" y="120" width="34" height="112" rx="8" fill="url(#mkt-grad)" />
    <rect x="234" y="92" width="34" height="140" rx="8" fill="url(#mkt-line)" />
    <rect x="288" y="66" width="34" height="166" rx="8" fill="url(#mkt-line)" />
    <path d="M78 150 132 122 186 96 240 72 294 52" stroke="#1261D6" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="6 7" fill="none" opacity=".55" />
    <circle cx="294" cy="52" r="7" fill="#1261D6" />
    <circle cx="294" cy="52" r="14" fill="#1261D6" opacity=".14" className="pulse-ring" />
  </svg>
);

const services = [
  {
    id: "web",
    index: "01",
    title: "Web & Software Development",
    intro:
      "Fast, secure and thoughtfully engineered digital products — from a first business website to a full management system.",
    items: [
      "Business website development",
      "E-commerce development",
      "Custom web applications",
      "Business management systems",
      "Website redesign and optimisation",
      "Maintenance and hosting solutions",
    ],
    art: <WebArt />,
  },
  {
    id: "ai",
    index: "02",
    title: "AI Solutions & Automation",
    intro:
      "Intelligent systems that remove repetitive work, answer customers instantly and connect the tools your team already uses.",
    items: [
      "AI-powered business solutions",
      "AI chatbot integrations",
      "Business process automation",
      "Workflow automation",
      "AI integrations into existing systems",
      "Intelligent digital solutions",
    ],
    art: <AiArt />,
  },
  {
    id: "marketing",
    index: "03",
    title: "Digital Marketing & Brand Management",
    intro:
      "A clear brand voice, consistent content and campaigns that put your business in front of the right people.",
    items: [
      "Social media management",
      "Social media marketing",
      "Content creation",
      "Digital advertising",
      "Brand development",
      "Social media strategy",
    ],
    art: <MarketingArt />,
  },
];

export default function Services() {
  return (
    <section id="services" className="section services">
      <div className="container">
        <div className="row g-4 align-items-end mb-5">
          <div className="col-lg-7">
            <span className="eyebrow reveal">What we do</span>
            <h2 className="section-title reveal" style={{ "--d": "0.06s" }}>
              Three divisions. One connected digital strategy.
            </h2>
          </div>
          <div className="col-lg-5">
            <p className="section-lead reveal" style={{ "--d": "0.12s" }}>
              Most businesses do not need more tools — they need the right ones, built properly and
              working together. Our three divisions are designed to do exactly that.
            </p>
          </div>
        </div>

        <div className="service-stack">
          {services.map((s, i) => (
            <article
              key={s.id}
              className={`service-row reveal ${i % 2 === 1 ? "service-row-reverse" : ""}`}
              style={{ "--d": `${0.05 * i}s` }}
            >
              <div className="service-art-wrap">
                <span className="service-index">{s.index}</span>
                {s.art}
              </div>

              <div className="service-body">
                <h3>{s.title}</h3>
                <p className="service-intro">{s.intro}</p>
                <ul className="service-list">
                  {s.items.map((item) => (
                    <li key={item}>
                      <span className="tick" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="service-link">
                  Explore this service <Arrow size={15} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}