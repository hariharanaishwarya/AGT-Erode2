# AGT GoDigital — Corporate Website

Plain HTML, CSS and JavaScript. No frameworks, no build step, no npm install.

## 1. Running the site

Open the project through a local web server. Double-clicking the HTML files will not work,
because the shared header, footer and content are loaded with JavaScript from the `assets` folder.

```bash
cd agt-website
python -m http.server 8000        # or: npx serve .  /  VS Code "Live Server"
```

Then visit http://localhost:8000

## 2. Folder structure

```
agt-website/
  index.html                       Home
  about-us.html                    About Us
  our-team.html                    Our Team (hover / tap cards)
  history.html                     History timeline
  digital-services.html            Digital Services overview
  e-learning.html                  Service page
  ecommerce-website-development.html  Service page
  seo.html                         Service page
  smm.html                         Service page
  additional-services.html         Expandable list of other services
  blog.html                        Blog listing
  blog-detail.html                 Blog post template (?post=slug)
  infrastructure-leasing.html      Infrastructure Leasing
  green-buildings.html             Green Buildings
  contact-us.html                  Contact form, details, map
  assets/
    css/style.css                  All styling (colours and fonts at the top in :root)
    js/data.js                     ALL EDITABLE CONTENT (company info, services, team, blog, stats…)
    js/main.js                     Header, footer, page rendering, animations, form logic
    images/
      logo/ banners/ home/ about/ team/ services/ blog/ projects/ infrastructure/ icons/
```

Header and footer are defined once in `assets/js/main.js` and appear on every page.

## 3. Updating content

Almost everything is in `assets/js/data.js`. Edit it in any text editor.

| To change…                 | Edit in `data.js`                                  |
|----------------------------|----------------------------------------------------|
| Company name, intro, phone, email, address, hours, map, social links | `company` |
| Animated statistics        | `stats` (set `value` and `suffix`)                 |
| Service cards and service pages | `services` (main four with full pages) and `additionalServices` |
| Homepage "Why choose us"   | `whyChoose`                                        |
| Testimonials               | `testimonials`                                     |
| Team members               | `team` (copy one object per person; the list is generated from `Array.from`, or replace it with explicit objects) |
| History milestones         | `history`                                          |
| Project showcase           | `projects`                                         |
| Infrastructure / Green Buildings text | `infrastructure`, `green`                  |
| Blog posts                 | `blog` (see below)                                 |
| Page banner titles         | `pages`                                            |

### Adding a service
- **Additional service:** add an object to `additionalServices` with `slug`, `title` and `short`.
  It appears on the Additional Services page automatically and gets its own anchor (`additional-services.html#slug`).
- **New full service page:** add an entry to `services` with a `page` filename, create the HTML file by copying
  `seo.html`, change `data-page` to a new key (add it to `SVC` in `main.js` and to `pages` in `data.js`), and add it to `NAV` in `main.js`.

### Adding a blog post
1. Add an object to `blog` in `data.js` with a unique `slug`, `title`, `date`, `author`, `image`, `excerpt`, and a `body` array.
   `body` items can be `{ t: "p", x: "text" }`, `{ t: "h2", x: "heading" }`, `{ t: "ul", items: [...] }`,
   or `{ t: "img", src: "blog/file.jpg", alt: "...", w: 1200, h: 650 }`.
2. The post automatically gets its own page at `blog-detail.html?post=<slug>`, and appears on the blog listing.

### Adding a team member
Add an object to `team` in `data.js` with `name`, `role`, `bio` and `image` (for example `team/team-member-09.jpg`).

### Changing contact details and social links
Edit the `company` block in `data.js`. The three social icons (Facebook, Twitter/X, LinkedIn) are read from `company.social`.
Replace the Google Maps URL in `company.mapEmbedUrl` (Google Maps → Share → Embed a map → copy the `src` value).

### Connecting the contact form
The form validates name, email, phone, subject and message. It does **not** show a success message until a backend is connected.
To connect it, set `FORM_ENDPOINT` at the top of `assets/js/main.js` to a URL that accepts a JSON POST.
Example endpoints include Formspree, a PHP script on the client's hosting, or a serverless function that emails the enquiry.

## 4. Replacing images

Every image slot has a placeholder. Until a real file exists, the slot shows a dashed box that reads
"Replace Image: <filename> <width × height px>". Drop the file into the folder shown below using the **same filename**, and the
placeholder is replaced automatically. Nothing else needs to change.

| Image (folder/file)                        | Recommended size |
|--------------------------------------------|------------------|
| `banners/home-banner.jpg`                  | 1920 × 600 px    |
| `banners/<page>-banner.jpg` (inner pages)  | 1920 × 600 px    |
| `logo/logo.png`                            | 400 × 150 px (optional; the text logo is shown if missing) |
| `home/home-about.jpg`                      | 800 × 600 px     |
| `home/client-logo-01.png` … `06.png`       | 300 × 200 px     |
| `services/service-<name>.jpg`              | 600 × 450 px     |
| `team/team-member-01.jpg` … `08.jpg`       | 500 × 600 px     |
| `blog/blog-01.jpg` … `06.jpg`              | 800 × 500 px     |
| `blog/blog-inline-01.jpg`                  | 1200 × 650 px    |
| `projects/project-01.jpg` … `06.jpg`       | 800 × 600 px     |
| `infrastructure/*.jpg`                     | 1200 × 800 px    |

Images are displayed with `object-fit: cover`, so the layout stays intact at any size.

## 5. Accessibility and performance

- Reduced-motion users see no animation (counters show final values, and reveal effects are disabled).
- Navigation works with the keyboard, and team cards can be opened with Enter.
- Images are lazy-loaded. Animations are CSS and IntersectionObserver based, with no heavy libraries.
- Every page has its own title and meta description.

## 6. Items that still need client input (all marked PLACEHOLDER in `data.js`)

- Brand name, founding year, company address, email, business hours, Google Maps embed URL
- Confirm the phone number, social links (LinkedIn page in particular) and the 35+ years figure
- Animated statistics (currently example values: 400+, 250+, 50+)
- Vision, mission, values, achievements, history milestones and years
- Team names, roles and bios (sample placeholders only; no real people)
- Project and client names, and approval to show client logos and testimonials
- Blog post content, dates and authors
- Infrastructure Leasing and Green Buildings copy
- Amazon Advertising, Shopify and Zoho Partner descriptions
- Form backend endpoint (`FORM_ENDPOINT`)
- All images
