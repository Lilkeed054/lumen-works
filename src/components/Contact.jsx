import { useState } from "react";
import { Arrow, IconMail, IconPin } from "./Icons";

const SERVICES = [
  "Web & Software Development",
  "AI Solutions & Automation",
  "Digital Marketing & Brand Management",
  "Not sure yet — let's talk",
];

const BUDGETS = ["Under $1,000", "$1,000 – $3,000", "$3,000 – $8,000", "$8,000+", "To be discussed"];

const EMAIL = "hello@lumenworks.co.zw";

const initial = {
  name: "",
  email: "",
  company: "",
  service: SERVICES[0],
  budget: BUDGETS[4],
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const update = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((err) => ({ ...err, [key]: undefined }));
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = {};

    if (!form.name.trim()) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      next.email = "Please enter a valid email address.";
    if (form.message.trim().length < 10)
      next.message = "A little more detail helps us respond properly.";

    setErrors(next);
    if (Object.keys(next).length) return;

    const subject = encodeURIComponent(`Project enquiry — ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company || "—"}\n` +
        `Service: ${form.service}\nBudget: ${form.budget}\n\n${form.message}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="row g-5">
          <div className="col-lg-5">
            <span className="eyebrow reveal">Contact</span>
            <h2 className="section-title reveal" style={{ "--d": "0.06s" }}>
              Tell us what you want to build.
            </h2>
            <p className="section-lead mt-3 reveal" style={{ "--d": "0.12s" }}>
              Share a few details about your business and your goals. We will respond with honest
              feedback and a clear next step.
            </p>

            <div className="contact-info reveal" style={{ "--d": "0.18s" }}>
              <a href={`mailto:${EMAIL}`} className="contact-line">
                <span className="contact-icon">
                  <IconMail />
                </span>
                <span>
                  <small>Email</small>
                  {EMAIL}
                </span>
              </a>

              <div className="contact-line">
                <span className="contact-icon">
                  <IconPin />
                </span>
                <span>
                  <small>Based in</small>
                  Harare, Zimbabwe — working with clients internationally
                </span>
              </div>
            </div>

            <div className="contact-socials reveal" style={{ "--d": "0.24s" }}>
              <a href="https://www.linkedin.com/company/lumenworks" target="_blank" rel="noreferrer noopener">
                LinkedIn
              </a>
              <a href="https://www.instagram.com/lumenworks" target="_blank" rel="noreferrer noopener">
                Instagram
              </a>
              <a href="https://www.facebook.com/lumenworks" target="_blank" rel="noreferrer noopener">
                Facebook
              </a>
            </div>
          </div>

          <div className="col-lg-7">
            <form className="contact-form reveal" style={{ "--d": "0.1s" }} onSubmit={handleSubmit} noValidate>
              <div className="row g-3">
                <div className="col-md-6">
                  <label htmlFor="cf-name">Your name</label>
                  <input
                    id="cf-name"
                    type="text"
                    value={form.name}
                    onChange={update("name")}
                    placeholder="Full name"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="col-md-6">
                  <label htmlFor="cf-email">Email address</label>
                  <input
                    id="cf-email"
                    type="email"
                    value={form.email}
                    onChange={update("email")}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>

                <div className="col-md-6">
                  <label htmlFor="cf-company">Company (optional)</label>
                  <input
                    id="cf-company"
                    type="text"
                    value={form.company}
                    onChange={update("company")}
                    placeholder="Business name"
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="cf-service">What do you need?</label>
                  <select id="cf-service" value={form.service} onChange={update("service")}>
                    {SERVICES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12">
                  <label htmlFor="cf-budget">Approximate budget</label>
                  <select id="cf-budget" value={form.budget} onChange={update("budget")}>
                    {BUDGETS.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="col-12">
                  <label htmlFor="cf-message">Project details</label>
                  <textarea
                    id="cf-message"
                    rows={5}
                    value={form.message}
                    onChange={update("message")}
                    placeholder="Tell us about your business, your goals and any deadlines."
                    aria-invalid={Boolean(errors.message)}
                  />
                  {errors.message && <span className="field-error">{errors.message}</span>}
                </div>

                <div className="col-12 d-flex flex-wrap align-items-center gap-3 mt-2">
                  <button type="submit" className="btn-lw btn-lw-primary">
                    Send Enquiry <Arrow size={16} />
                  </button>
                  {sent && (
                    <span className="form-success">
                      Your email app is opening with the enquiry ready to send.
                    </span>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}