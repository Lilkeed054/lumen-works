import { useState } from "react";

const steps = [
  {
    num: "01",
    title: "Discover",
    text: "We start by understanding the business, the market and the people you serve. We ask the uncomfortable questions early so the strategy is grounded in reality.",
    points: ["Business and goals review", "Audience and competitor research", "Technical and content audit"],
  },
  {
    num: "02",
    title: "Strategise",
    text: "Insight becomes a plan. We define the structure, the technology, the messaging and the measures of success before any design work begins.",
    points: ["Scope and architecture", "Messaging and brand direction", "Success metrics and roadmap"],
  },
  {
    num: "03",
    title: "Create",
    text: "Design and development move together. Interfaces are crafted in the browser, motion is tuned, and content is written for how people actually read.",
    points: ["UI and motion design", "Frontend and backend build", "Content and brand assets"],
  },
  {
    num: "04",
    title: "Deliver",
    text: "We test across devices, optimise performance, and ship with the documentation and training your team needs to take ownership.",
    points: ["Cross-device QA", "Performance optimisation", "Handover and training"],
  },
  {
    num: "05",
    title: "Grow",
    text: "Launch is the starting line. We monitor, maintain, iterate and expand — adding automation, campaigns and features as the business grows.",
    points: ["Monitoring and maintenance", "Automation and AI features", "Marketing and iteration"],
  },
];

export default function Process() {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <section className="section process">
      <div className="container">
        <div className="row g-4 align-items-end mb-5">
          <div className="col-lg-7">
            <span className="eyebrow reveal">Our process</span>
            <h2 className="section-title reveal" style={{ "--d": "0.06s" }}>
              A clear path from first conversation to lasting growth.
            </h2>
          </div>
          <div className="col-lg-5">
            <p className="section-lead reveal" style={{ "--d": "0.12s" }}>
              Five stages. No guesswork, no surprises — just steady, visible progress.
            </p>
          </div>
        </div>

        <div className="process-wrap reveal" style={{ "--d": "0.08s" }}>
          <div className="process-rail" role="tablist" aria-label="Process stages">
            <span
              className="process-progress"
              style={{ width: `${((active + 1) / steps.length) * 100}%` }}
            />
            {steps.map((s, i) => (
              <button
                key={s.num}
                type="button"
                role="tab"
                aria-selected={active === i}
                className={`process-tab ${active === i ? "active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="process-dot" />
                <span className="process-num">{s.num}</span>
                <span className="process-name">{s.title}</span>
              </button>
            ))}
          </div>

          <div className="process-panel" key={step.num}>
            <div className="row g-4 align-items-center">
              <div className="col-lg-7">
                <span className="panel-num">{step.num}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <ul className="panel-points">
                  {step.points.map((p) => (
                    <li key={p}>
                      <span className="tick" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-lg-5">
                <div className="panel-visual">
                  <div className="panel-orb" />
                  <span className="panel-visual-num">{step.num}</span>
                  <span className="panel-visual-label">{step.title}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}