const industries = [
    {
      name: "Retail & E-commerce",
      note: "Stores, catalogues and checkout flows that convert.",
      image:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=700&q=80&auto=format&fit=crop",
      alt: "Retail shop interior",
    },
    {
      name: "Fashion & Lifestyle",
      note: "Visual-first brand sites and lookbook experiences.",
      image:
        "https://images.unsplash.com/photo-1445205170230-053b83016050?w=700&q=80&auto=format&fit=crop",
      alt: "Fashion clothing rack",
    },
    {
      name: "Professional Services",
      note: "Credibility, clarity and lead generation.",
      image:
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=700&q=80&auto=format&fit=crop",
      alt: "Professional team meeting",
    },
    {
      name: "Startups",
      note: "Fast, flexible products that can grow with you.",
      image:
        "https://images.unsplash.com/photo-1552664730-d307ca884978?w=700&q=80&auto=format&fit=crop",
      alt: "Startup team working together",
    },
    {
      name: "Corporate Businesses",
      note: "Systems, portals and internal tooling.",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&q=80&auto=format&fit=crop",
      alt: "Modern corporate office",
    },
    {
      name: "Agriculture",
      note: "Marketplaces, data and digital reach.",
      image:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&q=80&auto=format&fit=crop",
      alt: "Agricultural green field",
    },
  ];
  
  export default function Industries() {
    return (
      <section className="section industries">
        <div className="container">
          <div className="row g-4 align-items-end mb-5">
            <div className="col-lg-7">
              <span className="eyebrow reveal">Industries</span>
              <h2 className="section-title reveal" style={{ "--d": "0.06s" }}>
                The sectors we build for.
              </h2>
            </div>
            <div className="col-lg-5">
              <p className="section-lead reveal" style={{ "--d": "0.12s" }}>
                Different industries have different realities. We adapt the approach to the sector
                rather than forcing one template onto every business.
              </p>
            </div>
          </div>
  
          <div className="row g-4">
            {industries.map((ind, i) => (
              <div className="col-md-6 col-lg-4" key={ind.name}>
                <div className="industry-card reveal" style={{ "--d": `${0.05 * i}s` }}>
                  <div className="industry-thumb">
                    <img src={ind.image} alt={ind.alt} loading="lazy" />
                  </div>
                  <div className="industry-body">
                    <span className="industry-index">0{i + 1}</span>
                    <h4>{ind.name}</h4>
                    <p>{ind.note}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }