export const company = {
  name: 'Lumen Works',
  tagline: 'Websites. Systems. Digital Growth.',
  email: import.meta.env.VITE_BUSINESS_EMAIL || 'lumenworks.zw@gmail.com',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '263715113134',
  instagram: import.meta.env.VITE_INSTAGRAM || 'lumenworks.tech',
  location: 'Zimbabwe · Serving clients worldwide',
}

export const whatsappLink = (message = 'Hello Lumen Works, I would like to discuss a project.') =>
  `https://wa.me/${company.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`

export const instagramLink = `https://instagram.com/${company.instagram}`

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services', dropdown: true },
  { label: 'Our Work', to: '/portfolio' },
  { label: 'About', to: '/about' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]

export const serviceLinks = [
  {
    label: 'Website Development',
    to: '/services/website-development',
    icon: 'Code',
    desc: 'Fast, responsive websites that convert.',
  },
  {
    label: 'Systems Development',
    to: '/services/systems-development',
    icon: 'Workflow',
    desc: 'Custom software built around your business.',
  },
  {
    label: 'Hosting & Domains',
    to: '/services/hosting-and-domains',
    icon: 'Cloud',
    desc: 'Reliable hosting with real support.',
  },
  {
    label: 'Social Media Marketing',
    to: '/services/social-media-marketing',
    icon: 'Megaphone',
    desc: 'Consistent content and campaign management.',
  },
]

export const services = [
  {
    id: 'website-development',
    icon: 'Code',
    title: 'Website Development',
    desc: 'We build fast, responsive, modern websites that communicate your brand and help turn visitors into customers.',
    items: [
      'Business websites',
      'Landing pages',
      'Portfolio websites',
      'E-commerce websites',
      'Website redesigns',
      'SEO foundations',
    ],
    cta: 'Explore Website Development',
    to: '/services/website-development',
  },
  {
    id: 'hosting-and-domains',
    icon: 'Cloud',
    title: 'Hosting & Domains',
    desc: 'Get your website online with dependable hosting and domain services supported by professional technical assistance.',
    items: [
      'Website hosting',
      'Domain registration & renewals',
      'SSL configuration',
      'Business email setup',
      'Website migration',
      'Backup & maintenance options',
    ],
    cta: 'Explore Hosting',
    to: '/services/hosting-and-domains',
  },
  {
    id: 'systems-development',
    icon: 'Workflow',
    title: 'Systems Development',
    desc: 'We develop custom digital systems that simplify operations, reduce repetitive tasks, and improve how businesses work.',
    items: [
      'Inventory management systems',
      'Booking & appointment systems',
      'CRM systems',
      'School management systems',
      'Dashboards & reporting',
      'Custom APIs & integrations',
    ],
    cta: 'Build a Custom System',
    to: '/services/systems-development',
  },
  {
    id: 'social-media-marketing',
    icon: 'Megaphone',
    title: 'Social Media Marketing',
    desc: 'We help businesses strengthen their online presence through strategic content, professional management, and targeted campaigns.',
    items: [
      'Account management',
      'Content calendars',
      'Graphic design',
      'Caption writing',
      'Content scheduling',
      'Paid campaign management',
      'Monthly reporting',
    ],
    cta: 'Grow Your Brand',
    to: '/services/social-media-marketing',
  },
  {
    id: 'maintenance-and-support',
    icon: 'ShieldCheck',
    title: 'Maintenance & Digital Support',
    desc: 'Keep your digital platforms secure, updated, and running smoothly with ongoing technical support.',
    items: [
      'Website updates',
      'Bug fixes',
      'Content changes',
      'Technical troubleshooting',
      'Maintenance plans',
      'Performance improvements',
    ],
    cta: 'Get Support',
    to: '/contact',
  },
]

export const valueProps = [
  {
    icon: 'Target',
    title: 'Business-Focused Solutions',
    text: 'Every decision is measured against one question: does this help your business grow?',
  },
  {
    icon: 'MonitorSmartphone',
    title: 'Responsive & Accessible',
    text: 'Sites and systems that work properly on phones, tablets, and desktops — for everyone.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Reliable Implementation',
    text: 'Careful engineering, tested builds, and no shortcuts that cost you later.',
  },
  {
    icon: 'MessagesSquare',
    title: 'Clear Communication',
    text: 'Plain-language updates, honest timelines, and no disappearing acts mid-project.',
  },
  {
    icon: 'LifeBuoy',
    title: 'Ongoing Support',
    text: 'We stay available after launch for updates, fixes, and improvements.',
  },
  {
    icon: 'Layers',
    title: 'Built to Scale',
    text: 'Solutions structured so they can grow with your business instead of blocking it.',
  },
]

export const processSteps = [
  {
    title: 'Discover',
    text: 'We understand your business, goals, requirements, and challenges.',
  },
  {
    title: 'Plan',
    text: 'We define the scope, features, timeline, deliverables, and budget.',
  },
  {
    title: 'Build',
    text: 'We design, develop, and test the solution with regular check-ins.',
  },
  {
    title: 'Launch & Support',
    text: 'We deploy the project and provide agreed support and maintenance.',
  },
]

export const whyLumen = [
  {
    icon: 'Timer',
    title: 'Reliable Delivery',
    text: 'Realistic timelines, agreed milestones, and consistent progress updates.',
  },
  {
    icon: 'Briefcase',
    title: 'Business-Focused Thinking',
    text: 'We solve operational problems, not just technical ones.',
  },
  {
    icon: 'Cpu',
    title: 'Modern Technology',
    text: 'Current, well-supported tools that stay maintainable years from now.',
  },
  {
    icon: 'Lock',
    title: 'Secure Development Practices',
    text: 'Careful handling of data, access, and third-party integrations.',
  },
  {
    icon: 'Headphones',
    title: 'Responsive Customer Support',
    text: 'Direct communication with the people who built your project.',
  },
  {
    icon: 'Handshake',
    title: 'Long-Term Partnership',
    text: 'We aim to be your technology partner, not a one-off vendor.',
  },
]

export const projects = [
  {
    name: 'AgroConnect Marketplace',
    category: 'Website Development · E-Commerce',
    description:
      'A live agricultural marketplace connecting local farmers and artisans directly with buyers. Features vendor storefronts, product discovery, subscription plans, and a responsive shopping experience.',
    tech: ['React', 'Responsive UI', 'Netlify'],
    liveUrl: 'https://agroconnectmarketplace.netlify.app',
  },
  {
    name: 'Taonashe Sirari — Portfolio',
    category: 'Portfolio Website',
    description:
      'A live personal portfolio for a frontend developer, showcasing projects, technical skills, and professional experience through a clean, modern interface.',
    tech: ['React', 'Bootstrap', 'Responsive'],
    liveUrl: 'https://lilkeed.netlify.app',
  },
  {
    name: 'Frosty Media',
    category: 'Website Development',
    description:
      'A live media website with a clean, modern, mobile-responsive design built to present content clearly and load fast.',
    tech: ['React', 'Responsive UI', 'Netlify'],
    liveUrl: 'https://frostymedia.netlify.app',
  },
]

export const faqs = [
  {
    q: 'What services does Lumen Works provide?',
    a: 'We provide website design and development, custom business systems, website hosting and domain services, social media marketing and management, and ongoing website maintenance and technical support.',
  },
  {
    q: 'How much does a website cost?',
    a: 'Cost depends on the number of pages, the features you need, and whether content or integrations are involved. We provide a written quote after a short discovery conversation so you know exactly what you are paying for before work begins.',
  },
  {
    q: 'How long does website development take?',
    a: 'A focused business website usually takes a few weeks from approved content to launch. Larger sites, e-commerce builds, and systems take longer. You receive an estimated timeline with your quote.',
  },
  {
    q: 'Can you build custom business systems?',
    a: 'Yes. We build inventory systems, booking systems, CRMs, school management software, dashboards, e-commerce management tools, and custom APIs tailored to how your business actually operates.',
  },
  {
    q: 'Do you provide hosting and domain registration?',
    a: 'Yes. We help you register domains, set up hosting through established providers, configure SSL, and manage renewals. Hosting specifications and pricing are confirmed with your quote.',
  },
  {
    q: 'Can you manage our social media accounts?',
    a: 'Yes. We handle strategy, content calendars, graphic design, captions, scheduling, community management, paid campaigns, and monthly reporting. Advertising spend is separate from management fees.',
  },
  {
    q: 'Do you provide ongoing maintenance?',
    a: 'Yes. Maintenance plans cover updates, bug fixes, content changes, troubleshooting, and performance improvements. Plans are agreed in advance so there are no surprise invoices.',
  },
  {
    q: 'Can you redesign an existing website?',
    a: 'Yes. We can rebuild or improve an existing site while preserving what already works, and we will advise honestly on whether a redesign or a targeted improvement is the better investment.',
  },
  {
    q: 'Do you work with international clients?',
    a: 'Yes. We work remotely with clients in different time zones and communicate over email, WhatsApp, and scheduled calls.',
  },
  {
    q: 'How do we start a project?',
    a: 'Send us a message through the contact form or WhatsApp. We will arrange a short discovery conversation, then prepare a written scope, timeline, and quote for your approval.',
  },
]

export const expectations = [
  {
    icon: 'MessagesSquare',
    title: 'Clear Communication',
    text: 'You always know what stage the project is at and what is expected next.',
  },
  {
    icon: 'FileCheck',
    title: 'Transparency',
    text: 'Written scope, written quotes, and no hidden additions after work starts.',
  },
  {
    icon: 'Timer',
    title: 'Reliable Delivery',
    text: 'Agreed milestones and honest updates if anything changes.',
  },
  {
    icon: 'LifeBuoy',
    title: 'Real Support',
    text: 'Access to the people who built the project after it goes live.',
  },
]

export const serviceDetails = {
  'website-development': {
    eyebrow: 'Website Development',
    title: 'Websites That Work as Hard as You Do',
    intro:
      'Your website is often the first impression a customer has of your business. We design and build fast, responsive, professional websites that communicate clearly and make it easy for people to contact you, buy from you, or trust you.',
    features: [
      {
        icon: 'Briefcase',
        title: 'Business Websites',
        text: 'Multi-page sites that present your services, build credibility, and generate enquiries.',
      },
      {
        icon: 'MousePointerClick',
        title: 'Landing Pages',
        text: 'Focused single-page builds designed around one specific offer or campaign.',
      },
      {
        icon: 'Image',
        title: 'Portfolio Websites',
        text: 'Clean showcases for creative professionals, agencies, and consultants.',
      },
      {
        icon: 'ShoppingCart',
        title: 'E-Commerce Development',
        text: 'Product catalogues, cart flows, and checkout experiences that work smoothly on mobile.',
      },
      {
        icon: 'RefreshCw',
        title: 'Website Redesigns',
        text: 'Modernise an outdated site without losing the content and search presence you already have.',
      },
      {
        icon: 'Smartphone',
        title: 'Responsive Design',
        text: 'Layouts tested across phones, tablets, and desktops so nothing breaks for real visitors.',
      },
      {
        icon: 'Gauge',
        title: 'Speed Optimisation',
        text: 'Compressed assets, sensible loading, and clean markup so pages open quickly.',
      },
      {
        icon: 'Search',
        title: 'SEO Foundations',
        text: 'Proper titles, descriptions, semantic structure, and a sitemap so search engines can read your site.',
      },
      {
        icon: 'Mail',
        title: 'Form Integrations',
        text: 'Working contact and enquiry forms connected to the place your team actually checks.',
      },
      {
        icon: 'Wrench',
        title: 'Ongoing Maintenance',
        text: 'Updates, fixes, and content changes after launch so the site stays healthy.',
      },
    ],
    includes: [
      'Discovery conversation and written scope',
      'Design concepts before development starts',
      'Responsive build tested on real devices',
      'Working contact form with spam protection',
      'Page titles, descriptions, and sitemap',
      'Handover session and documentation',
      'Optional maintenance plan',
    ],
    cta: {
      title: 'Need a website that actually represents your business?',
      text: 'Tell us what you do and who you serve. We will come back with a clear scope, timeline, and quote.',
      primary: 'Request a Quote',
      secondary: 'See Our Work',
    },
  },
  'systems-development': {
    eyebrow: 'Systems Development',
    title: 'Custom Systems Built Around How You Work',
    intro:
      'Off-the-shelf software forces your business to adapt to it. We build custom systems around the way your team already operates — reducing duplicated work, replacing spreadsheets, and giving you accurate information when you need it.',
    features: [
      {
        icon: 'Boxes',
        title: 'Inventory Management',
        text: 'Track stock levels, movements, suppliers, and reorder points in one place.',
      },
      {
        icon: 'CreditCard',
        title: 'Point-of-Sale Systems',
        text: 'Fast sales capture linked directly to your stock and reporting.',
      },
      {
        icon: 'CalendarCheck',
        title: 'Booking & Appointments',
        text: 'Let customers or staff book available slots without double-booking.',
      },
      {
        icon: 'Users',
        title: 'CRM Systems',
        text: 'Keep customer details, interactions, and follow-ups in a single reliable record.',
      },
      {
        icon: 'GraduationCap',
        title: 'School Management',
        text: 'Student records, classes, attendance, results, and fee tracking.',
      },
      {
        icon: 'BarChart3',
        title: 'Dashboards & Reporting',
        text: 'Turn scattered data into clear numbers you can make decisions from.',
      },
      {
        icon: 'ShoppingBag',
        title: 'E-Commerce Management',
        text: 'Admin tools for orders, products, and fulfilment in one interface.',
      },
      {
        icon: 'Plug',
        title: 'APIs & Integrations',
        text: 'Connect your systems to payment providers, messaging tools, and other services.',
      },
      {
        icon: 'GitBranch',
        title: 'Workflow Automation',
        text: 'Remove repetitive manual steps from day-to-day operations.',
      },
    ],
    includes: [
      'Requirements gathering workshops',
      'Written technical specification',
      'Interface design review before build',
      'Staged development with progress demos',
      'Testing and user acceptance review',
      'Deployment and staff handover',
      'Post-launch support period',
    ],
    cta: {
      title: 'Have a process that is slowing your business down?',
      text: 'Describe the problem in plain language. We will tell you honestly whether custom software is the right answer.',
      primary: 'Discuss Your System',
      secondary: 'View Pricing',
    },
  },
  'hosting-and-domains': {
    eyebrow: 'Hosting & Domains',
    title: 'Reliable Hosting and Domain Management',
    intro:
      'A website is only useful when it stays online and loads quickly. We help you register domains, set up hosting through established providers, secure your site with SSL, and manage renewals so nothing expires unexpectedly.',
    features: [
      {
        icon: 'Server',
        title: 'Website Hosting',
        text: 'Hosting arranged through reputable providers and configured correctly for your site.',
      },
      {
        icon: 'Globe',
        title: 'Domain Registration',
        text: 'We help you choose and register a domain, and we manage renewals so you never lose it.',
      },
      {
        icon: 'Lock',
        title: 'SSL Configuration',
        text: 'HTTPS set up and verified so browsers do not warn visitors away.',
      },
      {
        icon: 'Mail',
        title: 'Business Email Setup',
        text: 'Professional email addresses on your own domain, configured on your devices.',
      },
      {
        icon: 'MoveRight',
        title: 'Website Migration',
        text: 'Move an existing site to new hosting without losing content, email, or search visibility.',
      },
      {
        icon: 'DatabaseBackup',
        title: 'Backup & Maintenance',
        text: 'Regular backups and maintenance options so a bad update is not a catastrophe.',
      },
    ],
    includes: [
      'Hosting provider selection advice',
      'Domain registration and DNS setup',
      'SSL certificate configuration',
      'Business email configuration',
      'Migration handled end to end',
      'Renewal reminders',
      'Technical support contact',
    ],
    cta: {
      title: 'Need hosting sorted without the guesswork?',
      text: 'Tell us what you are running and how much traffic you expect. We will recommend a setup that fits.',
      primary: 'Request a Quote',
      secondary: 'See Hosting Plans',
    },
  },
  'social-media-marketing': {
    eyebrow: 'Social Media Marketing',
    title: 'Consistent Social Media, Managed Properly',
    intro:
      'Posting randomly does not build a brand. We plan content in advance, design it professionally, publish it consistently, and report on what is actually happening — so your social presence supports your business instead of consuming your time.',
    features: [
      {
        icon: 'Compass',
        title: 'Social Media Strategy',
        text: 'A clear plan for what you post, who it is for, and what it should achieve.',
      },
      {
        icon: 'Settings',
        title: 'Page Setup & Optimisation',
        text: 'Complete, consistent profiles that look credible when someone checks you out.',
      },
      {
        icon: 'Palette',
        title: 'Content Creation',
        text: 'Graphics, photos, and copy designed around your brand rather than generic templates.',
      },
      {
        icon: 'PenLine',
        title: 'Caption Writing',
        text: 'Clear, on-brand captions with appropriate calls to action.',
      },
      {
        icon: 'CalendarDays',
        title: 'Content Calendars',
        text: 'A monthly plan approved in advance so nothing is rushed or forgotten.',
      },
      {
        icon: 'Send',
        title: 'Scheduling & Publishing',
        text: 'Consistent posting at sensible times without last-minute scrambling.',
      },
      {
        icon: 'MessagesSquare',
        title: 'Community Management',
        text: 'Replies and engagement handled professionally on your behalf.',
      },
      {
        icon: 'Megaphone',
        title: 'Paid Campaigns',
        text: 'Targeted advertising managed and optimised. Ad spend is billed separately.',
      },
      {
        icon: 'BarChart3',
        title: 'Monthly Reporting',
        text: 'Straightforward reports on reach, engagement, and what to adjust next month.',
      },
    ],
    includes: [
      'Monthly content calendar for approval',
      'Agreed number of posts per week',
      'Graphic design for every post',
      'Caption writing and hashtag research',
      'Scheduling and publishing',
      'Comment and message responses',
      'Monthly performance summary',
    ],
    cta: {
      title: 'Want your social media handled consistently?',
      text: 'Tell us which platforms you use and what you are trying to achieve. We will propose a realistic package.',
      primary: 'Request a Quote',
      secondary: 'See Marketing Packages',
    },
  },
}