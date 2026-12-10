/* ==========================================================================
   AGT GoDigital — shared header/footer, page rendering and interactions
   Content comes from assets/js/data.js. Edit that file, not this one.
   ========================================================================== */

// PLACEHOLDER: Set this to your form backend / API URL (POST JSON). Leave "" until connected.
const FORM_ENDPOINT = "";

const S = window.SITE;
const P = document.body.dataset.page;
const $ = (sel, root = document) => root.querySelector(sel);
const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Navigation ---------- */
const NAV = [
  { label: "Home", href: "index.html", key: "home" },
  { label: "About Us", href: "about-us.html", key: "about", children: [
    { label: "About Us", href: "about-us.html", key: "about" },
    { label: "Our Team", href: "our-team.html", key: "team" },
    { label: "History", href: "history.html", key: "history" }
  ]},
  { label: "Digital Services", href: "digital-services.html", key: "services", children: [
    { label: "E-Learning", href: "e-learning.html", key: "svc-elearning" },
    { label: "E-Commerce Website Development", href: "ecommerce-website-development.html", key: "svc-ecommerce" },
    { label: "SEO", href: "seo.html", key: "svc-seo" },
    { label: "SMM", href: "smm.html", key: "svc-smm" },
    { label: "Additional Services", href: "additional-services.html", key: "svc-additional" }
  ]},
  { label: "Blog", href: "blog.html", key: "blog" },
  { label: "Infrastructure Leasing", href: "infrastructure-leasing.html", key: "infra", children: [
    { label: "Infrastructure Leasing", href: "infrastructure-leasing.html", key: "infra" },
    { label: "Green Buildings", href: "green-buildings.html", key: "green" }
  ]},
  { label: "Contact Us", href: "contact-us.html", key: "contact" }
];

function isActive(item) {
  if (item.key === P) return true;
  if (item.children && item.children.some(c => c.key === P)) return true;
  if (item.key === "blog" && P === "blogdetail") return true;
  if (item.key === "services" && P.startsWith("svc-")) return true;
  return false;
}

function renderHeader() {
  const links = NAV.map(item => {
    const active = isActive(item) ? " active" : "";
    if (!item.children) return `<li><a class="${active.trim()}" href="${item.href}">${item.label}</a></li>`;
    const subs = item.children.map(c => `<li><a class="${c.key === P ? "active" : ""}" href="${c.href}">${c.label}</a></li>`).join("");
    return `<li class="has-dd"><button class="dd-toggle${active}" aria-expanded="false">${item.label}</button><ul class="dropdown">${subs}</ul></li>`;
  }).join("");

  $("#site-header").innerHTML = `
    <header class="site-header">
      <div class="container header-inner">
        <a class="logo" href="index.html" aria-label="${S.company.name} home">
          <img src="assets/images/logo/logo.png" alt="${S.company.name} logo" data-hide="1">
          <span class="logo-text">${S.company.name}</span>
        </a>
        <button class="hamburger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
        <nav class="main-nav" aria-label="Main navigation">
          <ul>${links}</ul>
          <a class="btn btn-sm nav-cta" href="contact-us.html">Contact Us</a>
        </nav>
      </div>
    </header>`;
}

function socialIcons() {
  const icons = {
    facebook: { label: "Facebook", d: "M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.3c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z" },
    twitter: { label: "Twitter / X", d: "M18.2 2H21l-6.5 7.4L22 22h-6.8l-5.3-6.9L4 22H1.2l7-8L.8 2h7l4.8 6.3zM17 20h1.8L6.9 3.9H5z" },
    linkedin: { label: "LinkedIn", d: "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z" }
  };
  return `<div class="social">${Object.entries(icons).map(([k, i]) =>
    `<a href="${S.company.social[k]}" target="_blank" rel="noopener noreferrer" aria-label="${S.company.name} on ${i.label}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${i.d}"/></svg></a>`
  ).join("")}</div>`;
}

function renderFooter() {
  const year = new Date().getFullYear();
  const svc = [
    ["E-Learning", "e-learning.html"], ["E-Commerce Website Development", "ecommerce-website-development.html"],
    ["SEO", "seo.html"], ["SMM", "smm.html"], ["Additional Services", "additional-services.html"]
  ].map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("");
  const quick = [["Home", "index.html"], ["About Us", "about-us.html"], ["Our Team", "our-team.html"], ["History", "history.html"], ["Blog", "blog.html"], ["Contact Us", "contact-us.html"]]
    .map(([t, h]) => `<li><a href="${h}">${t}</a></li>`).join("");

  $("#site-footer").innerHTML = `
    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <a class="logo" href="index.html"><img src="assets/images/logo/logo.png" alt="" data-hide="1"><span class="logo-text">${S.company.name}</span></a>
          <p style="margin-top:14px">${S.company.intro}</p>
          ${socialIcons()}
        </div>
        <div><h4>Quick Links</h4><ul>${quick}</ul></div>
        <div><h4>Our Services</h4><ul>${svc}</ul></div>
        <div><h4>Contact Information</h4><ul>
          <li><a href="mailto:${S.company.email}">${S.company.email}</a></li>
          <li><a href="tel:${S.company.phone.replace(/\s/g, "")}">${S.company.phone}</a></li>
          <li>${S.company.address}</li>
        </ul></div>
      </div>
      <div class="container copyright">&copy; ${year} ${S.company.name}. All rights reserved.</div>
    </footer>`;
}

/* ---------- Shared building blocks ---------- */
function frame(src, alt, w, h, cls = "") {
  const style = w ? ` style="aspect-ratio:${w}/${h}"` : "";
  const size = w ? `${w} × ${h} px` : "";
  return `<div class="img-frame ${cls}"${style}><img src="assets/images/${src}" alt="${alt}" loading="lazy" data-ph="1" data-ph-label="${src}" data-ph-size="${size}"></div>`;
}

function banner(key, o = {}) {
  const b = { ...S.pages[key], ...o };
  return `
    <section class="hero-wrap"><div class="page-banner">
      <img src="assets/images/${b.image}" alt="" data-ph="1" data-ph-label="${b.image}" data-ph-size="1920 × 600 px">
      <div class="container banner-content">
        <div class="breadcrumb"><a href="index.html">Home</a> / ${b.title}</div>
        <h1>${b.title}</h1>
        ${b.sub ? `<p>${b.sub}</p>` : ""}
      </div>
    </div></section>`;
}

function sectionHead(eyebrow, title, text = "") {
  return `<div class="section-head reveal"><span class="eyebrow">${eyebrow}</span><h2>${title}</h2>${text ? `<p>${text}</p>` : ""}</div>`;
}

function statsBlock() {
  return `<section class="stats"><div class="container stats-grid">${S.stats.map(s => `
    <div class="reveal"><div class="stat-value" data-count="${s.value}" data-suffix="${s.suffix}">0</div><div class="stat-label">${s.label}</div></div>`).join("")}
  </div></section>`;
}

function ctaBlock(title = "Let's build your digital growth strategy", text = "Tell us about your business and goals. Our experts will get back to you.") {
  return `<section class="cta-band reveal"><div class="container"><h2>${title}</h2><p>${text}</p><a class="btn btn-light" href="contact-us.html">Talk to Our Experts</a></div></section>`;
}

function serviceCard(s) {
  return `<article class="card reveal"><div class="num-badge">${s.num}</div><h3>${s.title}</h3><p>${s.short}</p>
    <div class="card-foot"><a class="read-more" href="${s.page}">Read More &rarr;</a></div></article>`;
}

function blogCard(p) {
  return `<article class="card blog-card reveal">${frame(p.image, p.title, 800, 500)}
    <div class="meta">${p.date} &middot; ${p.author}</div><h3>${p.title}</h3><p>${p.excerpt}</p>
    <div class="card-foot"><a class="read-more" href="blog-detail.html?post=${p.slug}">Read More &rarr;</a></div></article>`;
}

/* ---------- Page renderers ---------- */
const R = {

  home() {
    return `
    <section class="hero"><div class="page-banner">
      <img src="assets/images/banners/home-banner.jpg" alt="" data-ph="1" data-ph-label="home-banner.jpg" data-ph-size="1920 × 600 px">
      <div class="container banner-content">
        <span class="eyebrow" style="color:#ffd27a">Web &bull; eCommerce &bull; Digital Marketing</span>
        <h1>We Are Experts in <span class="typing">Digital Growth</span></h1>
        <p>${S.company.intro}</p>
        <div class="actions">
          <a class="btn btn-light" href="digital-services.html">All Services</a>
          <a class="btn btn-outline" style="color:#fff;border-color:#fff" href="contact-us.html">Get a Quote</a>
        </div>
      </div>
    </div></section>

    <section><div class="container split">
      <div class="split-media reveal">${frame("home/home-about.jpg", "Our team at work", 800, 600)}</div>
      <div class="reveal">
        <span class="eyebrow">About Us</span>
        <h2>Customised Solutions Built for the Future</h2>
        <p class="lead">With ${S.company.yearsInBusiness} years of experience, we design and develop bespoke websites that are device-friendly and reach the right audience.</p>
        <p>Our core principle is to deliver value at the right cost. ROI matters in business, so we build products that offer the best possible return.</p>
        <a class="btn btn-outline" href="about-us.html">Read More</a>
      </div>
    </div></section>

    ${statsBlock()}

    <section class="section-alt"><div class="container">
      ${sectionHead("Our Services", "What We Do For You", "Digital marketing, Google Ads, eCommerce, web design and development, all under one roof.")}
      <div class="grid grid-4">${S.services.map(serviceCard).join("")}</div>
      <div style="text-align:center;margin-top:36px"><a class="btn" href="digital-services.html">All Services</a></div>
    </div></section>

    <section><div class="container">
      ${sectionHead("Why Choose Us", "Why We're the Right Partner for You")}
      <div class="grid grid-3">${S.whyChoose.map(w => `<div class="feature reveal"><h3>${w.title}</h3><p>${w.text}</p></div>`).join("")}</div>
    </div></section>

    <section class="section-alt"><div class="container">
      ${sectionHead("Our Projects", "Selected Work", "PLACEHOLDER: Replace with approved project images and client names.")}
      <div class="grid grid-3">${S.projects.map(p => `
        <div class="project reveal">${frame(p.image, p.title, 800, 600, "")}
          <div class="caption"><strong>${p.title}</strong><br><small>${p.client}</small></div></div>`).join("")}</div>
    </div></section>

    <section><div class="container">
      ${sectionHead("Our Team", "Meet Our Team")}
      <div class="grid grid-4">${S.team.slice(0, 4).map(m => teamCard(m)).join("")}</div>
      <div style="text-align:center;margin-top:36px"><a class="btn btn-outline" href="our-team.html">View All</a></div>
    </div></section>

    <section class="section-alt"><div class="container">
      ${sectionHead("Testimonials", "What People Say")}
      <div class="grid grid-3">${S.testimonials.map(t => `
        <figure class="quote-card reveal" style="margin:0"><blockquote>&ldquo;${t.quote}&rdquo;</blockquote>
        <cite>${t.name}</cite><small>${t.role}</small></figure>`).join("")}</div>
    </div></section>

    <section><div class="container">
      ${sectionHead("Our Clients", "Trusted by Businesses Across Industries")}
      <div class="client-row">${S.clients.map((c, i) => frame(`home/client-logo-${String(i + 1).padStart(2, "0")}.png`, c, 3, 2, "reveal")).join("")}</div>
    </div></section>

    <section class="section-alt"><div class="container">
      ${sectionHead("Latest Blog Posts", "From Our Blog")}
      <div class="grid grid-3">${S.blog.slice(0, 3).map(blogCard).join("")}</div>
      <div style="text-align:center;margin-top:36px"><a class="btn btn-outline" href="blog.html">All Posts</a></div>
    </div></section>

    ${ctaBlock()}`;
  },

  about() {
    return banner("about") + `
    <section><div class="container split">
      <div class="split-media reveal">${frame("about/about-company.jpg", "About the company", 800, 600)}</div>
      <div class="reveal">
        <span class="eyebrow">About the Company</span>
        <h2>Company Introduction</h2>
        <p class="lead">${S.company.intro}</p>
        <p>With ${S.company.yearsInBusiness} years in business, we combine experience in software development with digital marketing to help companies grow.</p>
      </div>
    </div></section>

    <section class="section-alt"><div class="container">
      ${sectionHead("Direction", "Vision, Mission & Values")}
      <div class="grid grid-3">
        <div class="card reveal"><h3>Our Vision</h3><p>PLACEHOLDER: Client vision statement.</p></div>
        <div class="card reveal"><h3>Our Mission</h3><p>PLACEHOLDER: Client mission statement.</p></div>
        <div class="card reveal"><h3>Our Values</h3><p>PLACEHOLDER: Client values, e.g. delivering value at the right cost.</p></div>
      </div>
    </div></section>

    <section><div class="container">
      ${sectionHead("Expertise", "Our Expertise")}
      <div class="grid grid-3">${S.services.map(s => `<div class="feature reveal"><h3>${s.title}</h3><p>${s.short}</p></div>`).join("")}</div>
    </div></section>

    <section class="section-alt"><div class="container split">
      <div class="reveal"><span class="eyebrow">Achievements</span><h2>Company Achievements</h2><p>PLACEHOLDER: Awards, certifications and partnerships (e.g. Google Partner, Shopify Partner, Zoho Partner, if confirmed).</p></div>
      <div class="split-media reveal">${frame("about/about-achievements.jpg", "Company achievements", 800, 600)}</div>
    </div></section>

    ${statsBlock()}
    ${ctaBlock()}`;
  },

  team() {
    return banner("team") + `
    <section><div class="container">
      ${sectionHead("Our People", "Meet the Team", "Hover over a photo (or tap on mobile) to see name and role.")}
      <div class="grid grid-4">${S.team.map(m => teamCard(m)).join("")}</div>
    </div></section>
    ${ctaBlock("Want to work with our team?")}`;
  },

  history() {
    return banner("history") + `
    <section><div class="container split">
      <div class="reveal">
        <span class="eyebrow">Our Story</span>
        <h2>Company History</h2>
        <p class="lead">Over ${S.company.yearsInBusiness} years of growth, from early business roots to a full digital services company.</p>
        <p>PLACEHOLDER: Company history introduction and founding story.</p>
      </div>
      <div class="split-media reveal">${frame("about/history-intro.jpg", "Company history", 800, 600)}</div>
    </div></section>

    <section class="section-alt"><div class="container">
      ${sectionHead("Milestones", "Our Journey")}
      <div class="timeline">${S.history.map(h => `
        <div class="tl-item reveal"><div class="tl-year">${h.year}</div><h3>${h.title}</h3><p>${h.text}</p></div>`).join("")}</div>
    </div></section>
    ${ctaBlock()}`;
  },

  services() {
    return banner("services") + `
    <section><div class="container">
      ${sectionHead("Introduction", "Digital Services That Deliver Results", "We help businesses attract, convert and keep customers online through websites, eCommerce, search, social and paid marketing.")}
      <div class="grid grid-4">${S.services.map(serviceCard).join("")}</div>
      <div style="text-align:center;margin-top:36px"><a class="btn btn-outline" href="additional-services.html">Explore Additional Services</a></div>
    </div></section>

    <section class="section-alt"><div class="container">
      ${sectionHead("Why Choose Our Services", "Why Choose Us")}
      <div class="grid grid-3">${S.whyChoose.map(w => `<div class="feature reveal"><h3>${w.title}</h3><p>${w.text}</p></div>`).join("")}</div>
    </div></section>
    ${ctaBlock()}`;
  },

  service() {
    const s = S.services.find(x => x.slug === SVC[P]);
    const reverse = (P === "svc-smm" || P === "svc-ecommerce") ? " reverse" : "";
    let html = banner(P) + `
    <section><div class="container split${reverse}">
      <div class="split-media reveal">${frame(s.image, s.title + " image", 600, 450)}</div>
      <div class="reveal">
        <span class="eyebrow">Digital Service</span>
        <h2>${s.title}</h2>
        <p class="lead">${s.intro}</p>
        <ul class="check-list">${s.points.map(p => `<li>${p}</li>`).join("")}</ul>
        <a class="btn" href="contact-us.html">Get a Quote</a>
      </div>
    </div></section>

    <section class="section-alt"><div class="container">
      ${sectionHead("Details", s.extra.heading, s.extra.text)}`;
    if (P === "svc-seo") {
      html += `<div class="grid grid-3">${SEO_TYPES.map(t => `<div class="card reveal"><h3>${t.title}</h3><p>${t.text}</p></div>`).join("")}</div>`;
    }
    html += `</div></section>${ctaBlock()}`;
    return html;
  },

  additional() {
    return banner("svc-additional") + `
    <section><div class="container">
      ${sectionHead("More Services", "Additional Services", "Need something beyond our core services? Here is what else we offer. Add new entries in assets/js/data.js.")}
      <div class="grid grid-3">${S.additionalServices.map(s => `
        <article class="card reveal" id="${s.slug}"><h3>${s.title}</h3><p>${s.short}</p>
        <div class="card-foot"><a class="read-more" href="contact-us.html">Enquire &rarr;</a></div></article>`).join("")}</div>
    </div></section>
    ${ctaBlock()}`;
  },

  blog() {
    return banner("blog") + `
    <section><div class="container">
      ${sectionHead("Insights", "Latest from Our Blog", "Ideas, guides and updates on web development, digital marketing and technology.")}
      <div class="grid grid-3">${S.blog.map(blogCard).join("")}</div>
    </div></section>`;
  },

  blogdetail() {
    const slug = new URLSearchParams(location.search).get("post");
    const post = S.blog.find(p => p.slug === slug);
    if (!post) {
      document.title = "Post not found | " + S.company.name;
      return banner("blogdetail", { title: "Post Not Found", sub: "" }) +
        `<section><div class="container" style="text-align:center"><p>This blog post does not exist.</p><a class="btn" href="blog.html">Back to Blog</a></div></section>`;
    }
    document.title = post.title + " | " + S.company.name;
    const body = post.body.map(b => {
      if (b.t === "p") return `<p>${b.x}</p>`;
      if (b.t === "h2") return `<h2>${b.x}</h2>`;
      if (b.t === "ul") return `<ul>${b.items.map(i => `<li>${i}</li>`).join("")}</ul>`;
      if (b.t === "img") return `<figure>${frame(b.src, b.alt, b.w, b.h)}</figure>`;
      return "";
    }).join("");
    const related = S.blog.filter(p => p.slug !== slug).slice(0, 3);
    return banner("blogdetail", { title: post.title, sub: "Blog" }) + `
    <section><div class="container post">
      <div class="meta">${post.date} &middot; By ${post.author}</div>
      <div class="post-hero">${frame(post.image, post.title, 1200, 650)}</div>
      ${body}
      <div style="margin:36px 0"><a class="btn btn-outline" href="blog.html">&larr; Back to Blog</a></div>
    </div></section>
    <section class="section-alt"><div class="container">
      ${sectionHead("Related", "Related Blogs")}
      <div class="grid grid-3">${related.map(blogCard).join("")}</div>
    </div></section>`;
  },

  infra() {
    const I = S.infrastructure;
    return banner("infra") + `
    <section><div class="container split">
      <div class="reveal"><span class="eyebrow">Infrastructure Leasing</span><h2>Infrastructure Leasing Introduction</h2><p class="lead">${I.intro}</p><a class="btn" href="green-buildings.html">Explore Green Buildings</a></div>
      <div class="split-media reveal">${frame("infrastructure/infrastructure-main.jpg", "Infrastructure", 1200, 800)}</div>
    </div></section>
    <section class="section-alt"><div class="container">
      ${sectionHead("Features", "Infrastructure Features")}
      <div class="grid grid-3">${I.items.map(i => `<div class="card reveal"><h3>${i.title}</h3><p>${i.text}</p></div>`).join("")}</div>
    </div></section>
    <section><div class="container">
      ${sectionHead("Gallery", "Image Gallery")}
      <div class="grid grid-3">${[1, 2, 3].map(n => `<div class="reveal">${frame(`infrastructure/gallery-${String(n).padStart(2, "0")}.jpg`, "Infrastructure gallery image " + n, 1200, 800)}</div>`).join("")}</div>
    </div></section>
    ${ctaBlock("Enquire about infrastructure leasing")}`;
  },

  green() {
    const G = S.green;
    return banner("green") + `
    <section><div class="container split reverse">
      <div class="split-media reveal">${frame("infrastructure/green-building.jpg", "Green building", 1200, 800)}</div>
      <div class="reveal"><span class="eyebrow">Green Buildings</span><h2>Green Building Introduction</h2><p class="lead">${G.intro}</p>
        <ul class="check-list">${G.features.map(f => `<li>${f}</li>`).join("")}</ul></div>
    </div></section>
    <section class="section-alt"><div class="container">
      ${sectionHead("Sustainability", "Sustainable Building Features")}
      <div class="grid grid-4">${G.features.map(f => `<div class="feature reveal"><h3>${f}</h3><p>PLACEHOLDER: Details for ${f.toLowerCase()}.</p></div>`).join("")}</div>
    </div></section>
    ${ctaBlock("Interested in a green building?")}`;
  },

  contact() {
    const c = S.company;
    return banner("contact") + `
    <section><div class="container split">
      <div class="reveal">
        <span class="eyebrow">Get in Touch</span>
        <h2>Contact Information</h2>
        <ul class="contact-info" style="padding:0;margin:0">
          <li><strong>Address</strong>${c.address}</li>
          <li><strong>Email</strong><a href="mailto:${c.email}">${c.email}</a></li>
          <li><strong>Phone</strong><a href="tel:${c.phone.replace(/\s/g, "")}">${c.phone}</a></li>
          <li><strong>Business Hours</strong>${c.hours}</li>
        </ul>
        <p style="margin-top:20px"><strong>Follow us</strong></p>
        ${socialIcons()}
      </div>
      <div class="reveal">
        <h2>Get a Quote</h2>
        <form id="contact-form" class="form" novalidate>
          <div><label for="f-name">Full Name *</label><input id="f-name" name="name" autocomplete="name"><span class="field-error" data-err="name"></span></div>
          <div><label for="f-email">Email Address *</label><input id="f-email" name="email" type="email" autocomplete="email"><span class="field-error" data-err="email"></span></div>
          <div><label for="f-phone">Phone Number *</label><input id="f-phone" name="phone" type="tel" autocomplete="tel"><span class="field-error" data-err="phone"></span></div>
          <div><label for="f-subject">Subject *</label><input id="f-subject" name="subject"><span class="field-error" data-err="subject"></span></div>
          <div class="full"><label for="f-message">Message *</label><textarea id="f-message" name="message"></textarea><span class="field-error" data-err="message"></span></div>
          <div class="full"><button class="btn" type="submit">Submit</button></div>
          <div class="full form-msg" role="status" aria-live="polite" hidden></div>
        </form>
      </div>
    </div></section>
    <section class="section-alt" style="padding-top:0"><div class="container">
      <div class="map-frame"><iframe src="${c.mapEmbedUrl}" title="${c.name} location map" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
    </div></section>`;
  }
};

const SVC = {
  "svc-elearning": "e-learning",
  "svc-ecommerce": "ecommerce-website-development",
  "svc-seo": "seo",
  "svc-smm": "smm"
};

const SEO_TYPES = [
  { title: "On-Page SEO", text: "Optimising titles, headings, content and internal links so search engines clearly understand each page." },
  { title: "Off-Page SEO", text: "Building authority and relevant references from other reputable websites." },
  { title: "Technical SEO", text: "Improving site speed, mobile usability, crawlability and structured data." }
];

function teamCard(m) {
  return `<div class="team-card reveal" tabindex="0">
    ${frame(m.image, m.name + " photo", 500, 600)}
    <div class="team-overlay"><h3>${m.name}</h3><p class="role">${m.role}</p><p>${m.bio}</p></div>
  </div>`;
}

/* ---------- Behaviour ---------- */
function initNav() {
  const header = $(".site-header");
  $(".hamburger").addEventListener("click", e => {
    const open = header.classList.toggle("nav-open");
    e.currentTarget.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", e => {
    const toggle = e.target.closest(".dd-toggle");
    if (toggle) {
      const li = toggle.parentElement;
      const open = li.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    }
  });
}

function initCounters() {
  const els = document.querySelectorAll("[data-count]");
  if (!els.length) return;
  const run = el => {
    const target = Number(el.dataset.count), suffix = el.dataset.suffix || "";
    if (REDUCED) { el.textContent = target + suffix; return; }
    const duration = 1800, start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { run(en.target); io.unobserve(en.target); }
  }), { threshold: 0.4 });
  els.forEach(el => { el.textContent = "0" + (el.dataset.suffix || ""); io.observe(el); });
}

function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (REDUCED || !("IntersectionObserver" in window)) { els.forEach(el => el.classList.add("visible")); return; }
  const io = new IntersectionObserver(entries => entries.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add("visible"); io.unobserve(en.target); }
  }), { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

function initTeamTap() {
  document.addEventListener("click", e => {
    const card = e.target.closest(".team-card");
    document.querySelectorAll(".team-card.active").forEach(c => { if (c !== card) c.classList.remove("active"); });
    if (card) card.classList.toggle("active");
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Enter" && e.target.classList && e.target.classList.contains("team-card")) e.target.classList.toggle("active");
  });
}

function initForm() {
  const f = document.getElementById("contact-form");
  if (!f) return;
  const rules = {
    name: v => v.trim().length >= 2 || "Please enter your full name.",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Please enter a valid email address.",
    phone: v => /^\+?[0-9\s-]{7,15}$/.test(v.trim()) || "Please enter a valid phone number.",
    subject: v => v.trim().length >= 3 || "Please enter a subject.",
    message: v => v.trim().length >= 10 || "Message should be at least 10 characters."
  };
  const msg = f.querySelector(".form-msg");
  const show = (type, text) => { msg.hidden = false; msg.className = "full form-msg " + type; msg.textContent = text; };

  const check = name => {
    const el = f.elements[name];
    const res = rules[name](el.value);
    const err = f.querySelector(`[data-err="${name}"]`);
    const ok = res === true;
    el.classList.toggle("invalid", !ok);
    el.setAttribute("aria-invalid", String(!ok));
    err.textContent = ok ? "" : res;
    return ok;
  };

  f.addEventListener("input", e => { if (rules[e.target.name]) check(e.target.name); });

  f.addEventListener("submit", async e => {
    e.preventDefault();
    const valid = Object.keys(rules).map(check).every(Boolean);
    if (!valid) { show("error", "Please correct the highlighted fields."); return; }
    if (!FORM_ENDPOINT) {
      show("error", "This form is not connected to a backend yet. Set FORM_ENDPOINT in assets/js/main.js.");
      return;
    }
    const data = Object.fromEntries(new FormData(f).entries());
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(res.status);
      f.reset();
      show("success", "Thank you! We have received your enquiry and will contact you shortly.");
    } catch (err) {
      show("error", "Sorry, your message could not be sent. Please try again or call us directly.");
    }
  });
}

// Replace missing images with a labelled placeholder; remove logo if absent.
document.addEventListener("error", e => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement)) return;
  if (img.dataset.ph) {
    const ph = document.createElement("div");
    ph.className = "img-placeholder";
    ph.innerHTML = `Replace Image<br><strong>${img.dataset.phLabel}</strong>${img.dataset.phSize ? "<br>" + img.dataset.phSize : ""}`;
    img.replaceWith(ph);
  } else if (img.dataset.hide) {
    img.remove();
  }
}, true);

/* ---------- Boot ---------- */
renderHeader();
renderFooter();
const rendererKey = (P.startsWith("svc-") && P !== "svc-additional") ? "service" : (P === "svc-additional" ? "additional" : P);
$("#main").innerHTML = R[rendererKey] ? R[rendererKey]() : "<p>Page not found.</p>";
initNav();
initReveal();
initCounters();
initTeamTap();
initForm();
