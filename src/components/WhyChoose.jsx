import { IconSpark, IconLayers, IconPalette, IconTarget, IconUsers, IconShield } from "./Icons";

const reasons = [
  {
    icon: <IconSpark />,
    title: "Innovative thinking",
    text: "We look for the smarter route — the idea that solves the problem properly instead of repeating what has already been done.",
    size: "wide",
  },
  {
    icon: <IconLayers />,
    title: "Technology-driven",
    text: "Modern frameworks, AI and automation are part of how we build, not an afterthought.",
  },
  {
    icon: <IconPalette />,
    title: "Creative execution",
    text: "Design and motion treated with the same seriousness as engineering. Craft is visible in the details.",
  },
  {
    icon: <IconTarget />,
    title: "Business-focused",
    text: "Every decision maps back to a commercial goal: more enquiries, more sales, less wasted effort.",
  },
  {
    icon: <IconUsers />,
    title: "Real collaboration",
    text: "You work directly with the people building your project. Clear communication, no layers.",
  },
  {
    icon: <IconShield />,
    title: "Long-term support",
    text: "Hosting, maintenance, iteration and growth — we stay with the product after launch.",
    size: "wide",
  },
];

export default function WhyChoose() {
  return (
    <section className="section why">
      <div className="container">
        <div className="row g-4 align-items-end mb-5">
          <div className="col-lg-7">
            <span className="eyebrow reveal">Why Lumen Works</span>
            <h2 className="section-title reveal" style={{ "--d": "0.06s" }}>
              Built on craft, driven by outcomes.
            </h2>
          </div>
          <div className="col-lg-5">
            <p className="section-lead reveal" style={{ "--d": "0.12s" }}>
              A serious digital product needs more than good visuals. It needs engineering
              discipline, strategic clarity and motion that guides rather than distracts.
            </p>
          </div>
        </div>

        <div className="bento">
          {reasons.map((r, i) => (
            <div
              key={r.title}
              className={`bento-item reveal ${r.size === "wide" ? "bento-wide" : ""}`}
              style={{ "--d": `${0.05 * i}s` }}
            >
              <span className="bento-icon">{r.icon}</span>
              <h4>{r.title}</h4>
              <p>{r.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}