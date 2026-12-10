/* ==========================================================================
   SITE CONTENT — edit this file to update the website.
   Items marked PLACEHOLDER must be replaced with verified client information.
   ========================================================================== */
window.SITE = {

  company: {
    name: "AGT GoDigital",                       // PLACEHOLDER: confirm brand name
    tagline: "Web, eCommerce & Digital Growth Solutions",
    intro: "We design and develop bespoke, device-friendly websites and drive business growth through well-planned digital marketing. Based in Coimbatore, India.",
    yearsInBusiness: "35+",                      // Reference site states "over 35 years" — confirm
    phone: "+91 73396 17222",                    // Listed on the reference site — confirm
    email: "PLACEHOLDER@example.com",            // PLACEHOLDER
    address: "PLACEHOLDER: Company address, Coimbatore, Tamil Nadu, India",
    hours: "Monday – Saturday, 9:30 AM – 6:30 PM (PLACEHOLDER)",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=PLACEHOLDER", // Replace with the Google Maps embed URL
    social: {
      facebook: "https://www.facebook.com/agtindia14/",   // Confirm
      twitter: "https://x.com/agtindia",                  // Confirm
      linkedin: "https://in.linkedin.com/company/agt-electronics-ltd" // Confirm the correct company page
    }
  },

  // Statistics shown with count-up animation. Values are EXAMPLES — replace with confirmed figures.
  stats: [
    { label: "Total Clients", value: 400, suffix: "+" },
    { label: "Completed Projects", value: 250, suffix: "+" },
    { label: "Happy Team Members", value: 50, suffix: "+" }
  ],

  // Services. Four have dedicated pages with full details; the rest appear on the Additional Services page.
  services: [
    {
      slug: "e-learning", title: "E-Learning", page: "e-learning.html", num: "01",
      image: "services/service-elearning.jpg",
      short: "Learning platforms that make courses, assessments and progress tracking simple for learners and administrators.",
      intro: "We build online learning platforms that help organisations and educators deliver courses, track progress and engage learners anywhere.",
      points: ["Course and content management", "Quizzes, assessments and certificates", "Learner progress dashboards", "Mobile-friendly learning experience", "Secure user access and roles"],
      extra: { heading: "Learning platform solutions", text: "PLACEHOLDER: Describe your learning platform solutions and typical use cases." }
    },
    {
      slug: "ecommerce-website-development", title: "E-Commerce Website Development", page: "ecommerce-website-development.html", num: "02",
      image: "services/service-ecommerce.jpg",
      short: "Secure, user-friendly online stores with product filtering, payment gateways and inventory management.",
      intro: "We develop eCommerce websites that streamline online selling, from product catalogues and checkout to inventory and order management.",
      points: ["Product catalogue with filtering and search", "Secure checkout and payment gateway integration", "Inventory and order management", "Responsive design for every device", "Analytics and sales reporting"],
      extra: { heading: "Payment integration", text: "PLACEHOLDER: List the payment gateways supported and how they are set up." }
    },
    {
      slug: "seo", title: "SEO", page: "seo.html", num: "03",
      image: "services/service-seo.jpg",
      short: "Search engine optimisation and answer engine optimisation that help your site rank above competitors.",
      intro: "Our SEO work combines thoughtfully created content with technical and off-page processes so search engines understand and surface your website.",
      points: ["Keyword research and content planning", "On-page optimisation", "Off-page and link-building strategy", "Technical SEO audits and fixes", "AEO (answer engine optimisation)"],
      extra: { heading: "Why SEO matters", text: "PLACEHOLDER: Add the SEO benefits and reporting approach." }
    },
    {
      slug: "smm", title: "Social Media Marketing", page: "smm.html", num: "04",
      image: "services/service-smm.jpg",
      short: "Managing and growing your brand's presence through engaging content and targeted campaigns.",
      intro: "We manage and grow your brand across social platforms by creating engaging content, running targeted ad campaigns and building real audience connections.",
      points: ["Social media account management", "Content strategy and calendars", "Paid social campaigns", "Community engagement", "Monthly performance reporting"],
      extra: { heading: "Platforms we cover", text: "PLACEHOLDER: Confirm the platforms the client manages (e.g. Facebook, Instagram, LinkedIn, X)." }
    }
  ],

  additionalServices: [
    { slug: "web-design-development", title: "Web Design & Development", short: "Visually stunning, responsive websites tailored to your brand, built for usability and search-engine friendliness." },
    { slug: "sem", title: "SEM – Google & Bing Ads", short: "Targeted paid campaigns on Google and Bing Ads with strategic bidding, compelling ad copy and analytics to maximise ROI." },
    { slug: "custom-portal-development", title: "Custom Portal Development", short: "Custom web portals for employees, customers or partners, with intuitive design, secure access and scalable features." },
    { slug: "amazon-advertising", title: "Amazon Advertising Agency", short: "PLACEHOLDER: Short description of Amazon advertising services." },
    { slug: "shopify", title: "Shopify", short: "PLACEHOLDER: Short description of Shopify store development services." },
    { slug: "zoho-partner", title: "Zoho Partner", short: "PLACEHOLDER: Short description of Zoho implementation services." }
  ],

  // Homepage / About "why choose us" points (rewrite in the client's own voice if needed)
  whyChoose: [
    { title: "We understand your business first", text: "Before every project we learn how your business works: your go-to-market strategy, product strengths and what sets you apart." },
    { title: "Domain experience across industries", text: "Our team has worked across industries and platforms, so we can recommend strategies and technologies that fit your goals." },
    { title: "Time-conscious and process-driven", text: "We follow structured, proven processes for development, design, marketing and reporting, so work is delivered consistently and efficiently." }
  ],

  // Testimonials taken from the reference site — CONFIRM with the client before publishing
  testimonials: [
    { quote: "Inbound leads through our website have increased many fold. The AGT team delivered as promised.", name: "Amutha Arun", role: "Managing Director, Baron Power" },
    { quote: "It was a pleasure working with the AGT team. Their domain knowledge and customer focus are highly commendable.", name: "Karthik", role: "Founder, Madras Café, Australia" },
    { quote: "Within a couple of iterations we finalised the design. For professional website and SEO services, AGT is one of the best.", name: "O. A. Balasubramaniam", role: "Managing Director, Roots Cast Private Ltd" }
  ],

  // Client names for the logo area — replace with logo files in assets/images/home/ when approved
  clients: ["Client 01", "Client 02", "Client 03", "Client 04", "Client 05", "Client 06"],

  // Team — PLACEHOLDER names and roles only
  team: Array.from({ length: 8 }, (_, i) => ({
    name: "Team Member " + String(i + 1).padStart(2, "0"),
    role: "Designation / Job Role",
    bio: "PLACEHOLDER: Short professional description.",
    image: "team/team-member-" + String(i + 1).padStart(2, "0") + ".jpg"
  })),

  // History timeline — PLACEHOLDER years and milestones
  history: [
    { year: "YEAR", title: "Company Established", text: "PLACEHOLDER: Founding story. The reference site states the company has been operating for over 35 years." },
    { year: "YEAR", title: "Business Expansion", text: "PLACEHOLDER: Milestone details." },
    { year: "YEAR", title: "Digital Services Launched", text: "PLACEHOLDER: Milestone details." },
    { year: "YEAR", title: "Major Achievements", text: "PLACEHOLDER: Milestone details." },
    { year: "YEAR", title: "Further Development", text: "PLACEHOLDER: Milestone details." }
  ],

  projects: Array.from({ length: 6 }, (_, i) => ({
    title: "Project Name " + String(i + 1).padStart(2, "0"),
    client: "PLACEHOLDER: Client name",
    image: "projects/project-" + String(i + 1).padStart(2, "0") + ".jpg"
  })),

  // Infrastructure Leasing — PLACEHOLDER; client content not yet supplied
  infrastructure: {
    intro: "PLACEHOLDER: Introduction to the infrastructure leasing offering.",
    items: [
      { title: "Available Infrastructure", text: "PLACEHOLDER" },
      { title: "Sustainable Infrastructure", text: "PLACEHOLDER" },
      { title: "Facilities & Amenities", text: "PLACEHOLDER" }
    ]
  },

  green: {
    intro: "PLACEHOLDER: Green building introduction.",
    features: ["Energy efficiency", "Environmental benefits", "Sustainable building features", "Green infrastructure"]
  },

  // Blog posts. Each post opens its own detail page: blog-detail.html?post=<slug>
  blog: [
    {
      slug: "client-specific-crm-erp-development-benefits-roi", title: "Client-Specific CRM/ERP Development: Benefits & ROI",
      date: "PLACEHOLDER date", author: "PLACEHOLDER author", image: "blog/blog-01.jpg",
      excerpt: "How tailored CRM and ERP systems can improve efficiency and return on investment.",
      body: [
        { t: "p", x: "PLACEHOLDER: Replace with the full article text from the client." },
        { t: "h2", x: "Key benefits" },
        { t: "ul", items: ["Point one", "Point two", "Point three"] },
        { t: "img", src: "blog/blog-inline-01.jpg", alt: "Inline image description", w: 1200, h: 650 }
      ]
    },
    {
      slug: "the-importance-of-ui-and-ux-in-increasing-conversions", title: "The Importance of UI and UX in Increasing Conversions",
      date: "PLACEHOLDER date", author: "PLACEHOLDER author", image: "blog/blog-02.jpg",
      excerpt: "Why clear design and smooth user journeys matter for turning visitors into customers.",
      body: [{ t: "p", x: "PLACEHOLDER: Replace with the full article text from the client." }]
    },
    {
      slug: "ai-in-digital-marketing-how-ai-is-transforming-seo-ppc-and-social-media-campaigns-in-2025", title: "AI in Digital Marketing: How AI Is Transforming SEO, PPC, and Social Media",
      date: "PLACEHOLDER date", author: "PLACEHOLDER author", image: "blog/blog-03.jpg",
      excerpt: "How AI is changing search, paid advertising and social media campaigns.",
      body: [{ t: "p", x: "PLACEHOLDER: Replace with the full article text from the client." }]
    },
    {
      slug: "sample-post-04", title: "Sample Blog Post Four", date: "PLACEHOLDER date", author: "PLACEHOLDER author",
      image: "blog/blog-04.jpg", excerpt: "PLACEHOLDER excerpt.", body: [{ t: "p", x: "PLACEHOLDER body." }]
    },
    {
      slug: "sample-post-05", title: "Sample Blog Post Five", date: "PLACEHOLDER date", author: "PLACEHOLDER author",
      image: "blog/blog-05.jpg", excerpt: "PLACEHOLDER excerpt.", body: [{ t: "p", x: "PLACEHOLDER body." }]
    },
    {
      slug: "sample-post-06", title: "Sample Blog Post Six", date: "PLACEHOLDER date", author: "PLACEHOLDER author",
      image: "blog/blog-06.jpg", excerpt: "PLACEHOLDER excerpt.", body: [{ t: "p", x: "PLACEHOLDER body." }]
    }
  ],

  // Page banner text, one entry per page key used in <body data-page="...">
  pages: {
    about: { title: "About Us", sub: "Who we are and what drives us", image: "banners/about-banner.jpg" },
    team: { title: "Our Team", sub: "The people behind your digital success", image: "banners/team-banner.jpg" },
    history: { title: "Our History", sub: "Decades of growth and digital innovation", image: "banners/history-banner.jpg" },
    services: { title: "Digital Services", sub: "Solutions that grow your business online", image: "banners/digital-services-banner.jpg" },
    "svc-elearning": { title: "E-Learning", sub: "Learning platforms built for results", image: "banners/service-elearning-banner.jpg" },
    "svc-ecommerce": { title: "E-Commerce Website Development", sub: "Online stores that sell", image: "banners/service-ecommerce-banner.jpg" },
    "svc-seo": { title: "Search Engine Optimisation", sub: "Get found by the right customers", image: "banners/service-seo-banner.jpg" },
    "svc-smm": { title: "Social Media Marketing", sub: "Build your brand across social platforms", image: "banners/service-smm-banner.jpg" },
    "svc-additional": { title: "Additional Services", sub: "More ways we can help your business", image: "banners/additional-services-banner.jpg" },
    blog: { title: "Blog", sub: "Insights on web, marketing and technology", image: "banners/blog-banner.jpg" },
    blogdetail: { title: "Blog", sub: "", image: "banners/blog-banner.jpg" },
    infra: { title: "Infrastructure Leasing", sub: "PLACEHOLDER subtitle", image: "banners/infrastructure-banner.jpg" },
    green: { title: "Green Buildings", sub: "PLACEHOLDER subtitle", image: "banners/green-buildings-banner.jpg" },
    contact: { title: "Contact Us", sub: "Let's build your digital growth strategy", image: "banners/contact-banner.jpg" }
  }
};
