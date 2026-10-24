import Seo from '../components/Seo.jsx'
import PageHero from '../components/PageHero.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import CtaBand from '../components/CtaBand.jsx'
import { projects } from '../data/Site.js'

export default function Portfolio() {
  return (
    <>
      <Seo
        title="Our Work — Lumen Works"
        description="Live website and web application projects built by Lumen Works."
      />

      <PageHero
        eyebrow="Our Work"
        title="Live Projects We Have Built"
        text="A selection of live websites and web applications. Every project below is publicly accessible — click through and see it for yourself."
        actions={[
          { label: 'Start a Project', to: '/contact', variant: 'primary' },
          { label: 'View Services', to: '/services' },
        ]}
      />

      <section className="section">
        <div className="container">
          <div className="grid grid--3">
            {projects.map((p) => (
              <ProjectCard key={p.name} project={p} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        title="Your project could be next"
        text="Tell us what you are trying to build and we will tell you honestly how we would approach it."
        primary={{ label: 'Start a Project', to: '/contact' }}
        secondary={{ label: 'See Pricing', to: '/pricing' }}
      />
    </>
  )
}