import { useRef, useState } from "react";
import { Arrow } from "./Icons";

const projects = [
  {
    title: "Tatra Fashions",
    category: "Fashion & Lifestyle",
    description:
      "A refined digital storefront for a Zimbabwean fashion label — product storytelling, lookbook presentation and a smooth purchase journey.",
    tags: ["E-commerce", "Brand direction"],
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=900&q=80&auto=format&fit=crop",
    alt: "Tatra Fashions editorial fashion photography",
    theme: "theme-1",
  },
  {
    title: "Hwillerz FX",
    category: "Professional Services",
    description:
      "A credible, modern web presence for a financial markets brand, built to communicate trust clearly and convert enquiries.",
    tags: ["Website", "Content structure"],
    image:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=80&auto=format&fit=crop",
    alt: "Financial markets trading screens",
    theme: "theme-2",
  },
  {
    title: "AgroConnect Marketplace",
    category: "Agriculture",
    description:
      "A marketplace concept connecting agricultural producers with buyers, built around clear listings, search and a straightforward seller flow.",
    tags: ["Web application", "Marketplace"],
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80&auto=format&fit=crop",
    alt: "Agricultural farmland at golden hour",
    theme: "theme-3",
  },
  {
    title: "Lumen Works",
    category: "Agency",
    description:
      "Our own identity and website — a demonstration of the standards we bring to client work: considered typography, motion and performance.",
    tags: ["Brand", "Website"],
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80&auto=format&fit=crop",
    alt: "Lumen Works studio office space",
    theme: "theme-4",
  },
];

export default function Projects() {
  const railRef = useRef(null);
  const drag = useRef({ active: false, startX: 0, scroll: 0 });
  const [index, setIndex] = useState(0);

  const step = () => {
    const el = railRef.current;
    const card = el?.querySelector(".project-card");
    return card ? card.offsetWidth + 24 : 380;
  };

  const scrollByCards = (dir) => {
    railRef.current?.scrollBy({ left: dir * step(), behavior: "smooth" });
  };

  const onScroll = () => {
    const el = railRef.current;
    if (!el) return;
    setIndex(Math.round(el.scrollLeft / step()));
  };

  const onPointerDown = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = railRef.current;
    drag.current = { active: true, startX: e.clientX, scroll: el.scrollLeft };
    el.classList.add("dragging");
  };

  const onPointerMove = (e) => {
    if (!drag.current.active) return;
    const el = railRef.current;
    el.scrollLeft = drag.current.scroll - (e.clientX - drag.current.startX);
  };

  const endDrag = () => {
    if (!drag.current.active) return;
    drag.current.active = false;
    railRef.current?.classList.remove("dragging");
  };

  return (
    <section id="work" className="section work">
      <div className="container">
        <div className="row g-4 align-items-end mb-4">
          <div className="col-lg-7">
            <span className="eyebrow reveal">Selected work</span>
            <h2 className="section-title reveal" style={{ "--d": "0.06s" }}>
              Projects we have designed and built.
            </h2>
          </div>
          <div className="col-lg-5 d-flex justify-content-lg-end">
            <div className="rail-controls reveal" style={{ "--d": "0.12s" }}>
              <button type="button" className="rail-btn" aria-label="Previous project" onClick={() => scrollByCards(-1)}>
                <Arrow size={18} />
              </button>
              <button type="button" className="rail-btn rail-btn-next" aria-label="Next project" onClick={() => scrollByCards(1)}>
                <Arrow size={18} />
              </button>
            </div>
          </div>
        </div>

        <div
          className="rail"
          ref={railRef}
          onScroll={onScroll}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerLeave={endDrag}
        >
          {projects.map((p) => (
            <article className="project-card" key={p.title}>
              <div className={`project-art ${p.theme}`}>
                <img src={p.image} alt={p.alt} loading="lazy" />
                <span className="project-category-badge">{p.category}</span>
              </div>
              <div className="project-body">
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="rail-dots">
          {projects.map((p, i) => (
            <button
              key={p.title}
              type="button"
              aria-label={`Go to ${p.title}`}
              className={`rail-dot ${index === i ? "active" : ""}`}
              onClick={() =>
                railRef.current?.scrollTo({ left: i * step(), behavior: "smooth" })
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}