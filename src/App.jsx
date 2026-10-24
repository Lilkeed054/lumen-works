import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import WebsiteDevelopment from './pages/WebsiteDevelopment.jsx'
import SystemsDevelopment from './pages/SystemsDevelopment.jsx'
import Hosting from './pages/Hosting.jsx'
import SocialMedia from './pages/SocialMedia.jsx'
import Portfolio from './pages/Portfolio.jsx'
import About from './pages/About.jsx'
import Pricing from './pages/Pricing.jsx'
import Blog from './pages/Blog.jsx'
import Contact from './pages/Contact.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/website-development" element={<WebsiteDevelopment />} />
        <Route path="/services/systems-development" element={<SystemsDevelopment />} />
        <Route path="/services/hosting-and-domains" element={<Hosting />} />
        <Route path="/services/social-media-marketing" element={<SocialMedia />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<Privacy />} />
        <Route path="/terms-of-service" element={<Terms />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}