import { Link } from 'react-router-dom'
import Seo from '../components/Seo.jsx'
import Icon from '../components/Icon.jsx'
import PageHero from '../components/PageHero.jsx'
import CtaBand from '../components/CtaBand.jsx'

const upcoming = [
  {
    title: 'What a Business Website Actually Needs in 2025',
    category: 'Website Development',
    excerpt:
      'A practical breakdown of the pages, features, and technical foundations that matter for a business site — and the ones that do not.',
  },
  {
    title: 'When Custom Software Is Worth It (And When It Is Not)',
    category: 'Systems Development',
    excerpt:
      'How to tell whether a spreadsheet, an off-the-shelf tool, or a custom build is the right answer for your operation.',
  },
  {
    title: 'Hosting Explained Without the Jargon',
    category: 'Hosting',
    excerpt:
      'Storage, bandwidth, SSL, and backups explained in plain terms, plus what to check before you renew.',
  },
  {
    title: 'A Realistic Social Media Schedule for a Small Business',
    category: 'Marketing',
    excerpt:
      'How many posts you actually need, what to post about, and how to keep it sustainable without burning out.',
  },
  {
    title: 'Why Website Speed Matters More Than You Think',
    category: 'Performance',
    excerpt:
      'What actually slows a website down, how to measure it, and the fixes that make the biggest difference.',
  },
  {
    title: 'Preparing Your Content Before a Website Build',
    category: 'Process',
    excerpt:
      'The single biggest cause of website delays is missing content. Here is how to avoid it.',
  },
]

export default function Blog() {
  return (
    <>
      <Seo
        title="Blog & Resources — Lumen Works"
        description="Practical articles on websites, business systems, hosting, and digital marketing from Lumen Works."
      />

      <PageHero
        eyebrow="Blog & Resources"
        title="Practical Guidance, No Filler"
        text="Articles written for business owners rather than developers — clear explanations of the decisions that actually affect your website, systems, and online presence."
      />

      <section className="section">
        <div className="container">
          <div className="notice" style={{ marginBottom: 44, maxWidth: 760 }}>
            <Icon name="Info" size={18} />
            <span>
              Our resource library is being written now. The topics below are planned — subscribe by
              getting in touch if you would like to be notified when they are published.
            </span>
          </div>

          <div className="grid grid--3">
            {upcoming.map((post) => (
              <article key={post.title} className="card card--flex">
                <span
                  className="tag"
                  style={{ alignSelf: 'flex-start', marginBottom: 16, color: 'var(--red)', background: 'rgba(245,30,50,0.07)', borderColor: 'rgba(245,30,50,0.2)' }}
                >
                  {post.category}
                </span>
                <h2 className="card__title">{post.title}</h2>
                <p className="card__text" style={{ marginBottom: 20 }}>
                  {post.excerpt}
                </p>
                <div className="card__footer">
                  <span className="body-sm" style={{ fontStyle: 'italic' }}>
                    Coming soon
                  </span>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: 48 }}>
            <Link to="/contact" className="btn btn--outline btn--lg">
              Suggest a Topic
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Have a question we should answer?"
        text="Send it through and we will add it to the list — or just answer it directly."
        primary={{ label: 'Ask a Question', to: '/contact' }}
        secondary={{ label: 'Browse Services', to: '/services' }}
      />
    </>
  )
}