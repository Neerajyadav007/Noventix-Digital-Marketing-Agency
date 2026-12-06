# Noventix Website: Product Requirements Document (PRD)

**Owner:** Founder, Noventix | **Version:** 1.0 | **Date:** December 2026 | **Status:** Draft for build

## 1. Overview

Noventix is a digital marketing agency that is adding a new product: a QR menu, ordering, and rating system for restaurants. The company website is the first thing every prospect will see. It must do two jobs:

1. **Win agency clients** for services such as social media, Google Business Profile, ads, and websites.
2. **Sell the QR menu product** to restaurant owners, with a live demo they can try on their own phone in seconds.

This website is separate from the QR menu platform app (customer menus, restaurant dashboards, admin panel). The website is the marketing and lead-generation front door. The app runs on its own subdomain.

## 2. Goals and success metrics

| Goal | Metric | Target (first 90 days after launch) |
| --- | --- | --- |
| Generate leads | Form submissions + WhatsApp clicks + booked calls per month | 30+ (adjust after the first month of real data) |
| Convert restaurant owners | Demo views to inquiries | 8-10% of demo page visitors inquire |
| Build trust | Case studies and testimonials published | At least 3 |
| Be found | Google Business Profile and site indexed, ranking for local terms | Page 1 for brand name; growing impressions for "restaurant QR menu" terms |
| Be fast | Core Web Vitals | All "good" on mobile |

The targets are starting assumptions, since there is no baseline yet. Review them after 30 days of analytics.

## 3. Target audience

**Primary:** Restaurant, cafe, and cloud-kitchen owners and managers in India (start with your own city and region). They are busy, mostly on mobile, and care about footfall, reviews, and saving staff time. Many speak Hindi first.

**Secondary:** Small and mid-size business owners who need digital marketing (clinics, salons, retail, coaching).

**What visitors want to know within 10 seconds:** What do you do, will it work for me, what does it cost, and how do I talk to someone?

## 4. Scope

**In scope (v1)**

- Home, Services, QR Menu product page, Live Demo, Pricing, Case Studies, About, Blog, Contact, legal pages
- Lead capture forms, WhatsApp click-to-chat, call booking
- SEO foundation, analytics, mobile-first design
- English at launch; Hindi version as a later phase

**Out of scope (v1)**

- Customer login or client portal on this site (the app handles logins)
- Online payments for subscriptions (take payment through invoice or payment link at first)
- Complex CMS workflows, multi-user editing

## 5. Sitemap

- **Home**
- **Services** (overview, with sub-pages added later: Social Media, Google Business Profile, Performance Ads, Websites)
- **QR Menu for Restaurants** (product page)
  - **Live Demo** (sample restaurant menu + rating page)
  - **Pricing**
- **Case Studies** (and individual case study pages)
- **Blog**
- **About**
- **Contact / Book a Call**
- **Privacy Policy, Terms, Refund policy**

## 6. Page-by-page requirements

### 6.1 Home

- **Hero:** one clear headline for the main audience, one sentence of support, and two buttons: "See live demo" and "Chat on WhatsApp".
- **Proof strip:** client logos or a headline result (only use real numbers).
- **Two offer cards:** QR Menu System and Digital Marketing Services.
- **How it works:** 3 steps (we set up, you go live, you get reviews and orders).
- **Results or testimonials** section.
- **FAQ** (5-6 questions) and a final call-to-action.

### 6.2 QR Menu product page

- Problem and solution in plain language (low reviews, missed orders, printed menu hassles).
- Feature list grouped by benefit: menu, ordering, rating and Google reviews, WhatsApp alerts.
- A short screen recording or phone mockups of the menu, counter dashboard, and rating flow.
- Statement that every customer is invited to leave a Google review and low ratings also send private feedback (the compliant model).
- Pricing summary and a clear "Start 30-day pilot" call-to-action.
- Objection handling (free tools, staff training, customers who dislike phones).

### 6.3 Live Demo

- A real sample restaurant menu from the platform, opened in a phone-width frame or via a QR code visitors can scan with their own phone.
- Buttons to try the customer menu, the rating page, and a view-only counter dashboard.
- A form: "Want this for your restaurant?"

### 6.4 Pricing

- Three plan cards (Starter, Pro, Growth) with a feature comparison table, setup fee, and monthly price, matching your pricing sheet.
- Add-ons list and a note that marketing retainers are quoted separately.
- Prices in INR, and a statement on whether GST is included or extra.

### 6.5 Services

- One page listing each service with who it is for, what is included, and a call-to-action. Keep it short at launch and expand later.

### 6.6 Case Studies

- Each: client, problem, what you did, result with numbers, and a short quote. Use pilot restaurants first, with written permission.

### 6.7 About

- Founder story, team, why you started the QR menu product, location, and contact details. Real photos, not stock.

### 6.8 Blog

- Articles aimed at restaurant owners (how to get more Google reviews, how to reply to bad reviews, QR menu vs printed menu) to bring in search traffic.
- Categories, reading time, share buttons, and a call-to-action at the end of each article.

### 6.9 Contact / Book a Call

- Short form (name, phone, business name, what they need), a booking calendar, WhatsApp button, email, and address or service area.

## 7. Functional requirements

| ID | Requirement | Priority |
| --- | --- | --- |
| F1 | Lead form with validation, spam protection, and success message | Must |
| F2 | Every lead saved to a database or sheet AND emailed to you instantly | Must |
| F3 | Floating WhatsApp button on every page with a pre-filled message (different message per page) | Must |
| F4 | Call booking via embedded scheduler | Must |
| F5 | Live demo page linked to the platform's demo restaurant | Must |
| F6 | Blog with categories, SEO fields, and easy posting | Should |
| F7 | Pricing comparison table that is easy to edit | Should |
| F8 | Cookie/consent banner if marketing pixels are used | Should |
| F9 | Hindi language toggle | Could (phase 2) |
| F10 | Simple ROI calculator ("how many extra reviews per month") | Could |
| F11 | Newsletter sign-up | Could |

## 8. Non-functional requirements

- **Performance:** Largest Contentful Paint under 2.5 seconds on a mid-range Android phone over 4G. Compress and lazy-load images. Avoid heavy animation and large video autoplay.
- **Mobile first:** Most restaurant owners will open this from a WhatsApp link on a phone. Design for 360px width first.
- **SEO:** Clean URLs, unique titles and descriptions per page, sitemap.xml, robots.txt, structured data (Organization, LocalBusiness, FAQ, Article), and image alt text.
- **Accessibility:** Good color contrast, keyboard navigation, readable font sizes, and labels on form fields.
- **Security:** HTTPS only, form spam protection, no secrets in browser code, and basic security headers.
- **Reliability:** Uptime monitoring with an alert if the site goes down.
- **Legal:** Privacy policy covering form data and cookies, terms, and the consent wording required for collecting phone numbers (DPDP Act). Have a legal professional review the final policy text.

## 9. Content and brand

- **Tone:** Simple, confident, local. Avoid jargon. Talk about reviews, orders, and customers rather than "digital transformation".
- **Visuals:** Real phone screenshots of the product, real photos of you and clients, one consistent color palette and font pairing.
- **Language:** English at launch; keep text in a content file so Hindi can be added later.
- **Assets you need before build:** logo, brand colors, founder photo, 3 demo restaurant screens, one short demo video, service descriptions, pricing, and at least one testimonial.
- **Honest claims only:** Do not publish results you do not have yet. Use "pilot program" language until you have case studies.

## 10. Recommended tech stack

Since you are a developer, use the same stack as the QR menu platform so you learn and maintain one set of tools.

| Layer | Recommendation | Why |
| --- | --- | --- |
| Framework | **Next.js** (React, App Router) | Fast static pages, strong SEO, easy to reuse components with your platform |
| Styling | **Tailwind CSS** + **shadcn/ui** | Fast to build clean, consistent UI |
| Language | **TypeScript** | Fewer bugs, better editor help |
| Content (blog, case studies) | **MDX files in the repo** to start; move to **Sanity** or another headless CMS if you hire a content writer | Free, simple, and fast to start |
| Forms and leads | Next.js server action or API route saving to **Supabase** (or Google Sheets at the very start) | Lead data stays yours |
| Email notifications | **Resend** (or any transactional email service) | Instant email to you when a lead arrives |
| Spam protection | **Cloudflare Turnstile** or a honeypot field | Free, privacy-friendly |
| Booking | **Cal.com** or **Calendly** embed | No need to build a scheduler |
| WhatsApp | Plain `https://wa.me/<number>?text=...` links | Free, no API needed on the website |
| Analytics | **Google Analytics 4**, **Google Search Console**, optionally **Meta Pixel** | Measure traffic and ad performance |
| Hosting | **Vercel** | Easy deploys from GitHub, preview links, free tier to begin |
| DNS and domain | Your registrar plus **Cloudflare** (optional) | Fast DNS and extra protection |
| Monitoring | **Sentry** (errors) and **UptimeRobot** or similar (uptime) | Know before a client does |
| Fonts and icons | Google Fonts (self-hosted via `next/font`), **Lucide** icons | Fast and free |
| Animation | Minimal **Framer Motion** or CSS only | Keep the site light |

**Faster alternative:** If you want the marketing site live this week, build it in **Webflow** or **Framer** and put your engineering time into the platform. The trade-off is monthly platform fees and less control. For a developer-founder who already uses Next.js, building it in code is usually worth it.

**Check current pricing and limits** of Vercel, Supabase, Resend, and Cal.com before deciding, since free tiers change.

## 11. Architecture and domains

- `noventix.in`: this marketing website
- `app.noventix.in`: restaurant dashboard login and admin panel (platform app)
- `menu.noventix.in/{slug}`: customer menu and rating pages (platform app)
- `demo.noventix.in` or `menu.noventix.in/demo-cafe`: the demo restaurant

Keep the marketing site and the platform in **separate repositories or a monorepo** with shared UI components. Separating them means a website content change never risks breaking live restaurant orders.

## 12. Analytics and tracking plan

Track these events in GA4:

- Form submitted (with the page it came from)
- WhatsApp button clicked
- Demo opened, and demo QR scanned if you can detect it
- Booking completed
- Pricing page viewed
- Blog article read to the end

Review weekly in the first month: which page brings leads, where visitors drop off, and which blog posts get traffic. Add UTM links to every social post and ad so you know the source of each lead.

## 13. Timeline (one developer, rough estimate)

| Week | Work |
| --- | --- |
| 1 | Brand basics, copy for Home, QR Menu, Pricing; project setup; design system |
| 2 | Build Home, Services, QR Menu, Pricing pages; lead form and email notifications |
| 3 | Demo page, Contact and booking, About, legal pages, WhatsApp button |
| 4 | Blog setup with 2-3 first posts, SEO, analytics, performance and mobile testing |
| 5 | Fix list, content polish, launch, submit to Search Console, set up Google Business Profile |

A lean version (Home, QR Menu, Demo, Pricing, Contact) can launch in about 2 weeks. Add the rest after.

## 14. Launch checklist

- [ ] Domain connected with HTTPS
- [ ] All forms tested; leads arrive by email and in the database
- [ ] WhatsApp number and pre-filled messages tested on phone
- [ ] Demo links work on iPhone and cheap Android
- [ ] Page titles, descriptions, and social share images set
- [ ] sitemap.xml and robots.txt live; site submitted to Google Search Console
- [ ] Google Business Profile created and linked to the site
- [ ] Analytics events firing
- [ ] Privacy policy and terms published
- [ ] Lighthouse mobile score checked and major issues fixed
- [ ] Uptime monitor and error tracking active
- [ ] Broken link check done

## 15. Risks and mitigations

| Risk | Mitigation |
| --- | --- |
| Perfectionism delays launch | Launch the lean version, improve with real data |
| No case studies yet | Use pilot-program language; add real results as they arrive |
| Slow site from heavy images or video | Image compression, lazy loading, short muted demo video hosted efficiently |
| Leads fall through the cracks | Instant email and WhatsApp alert, and a simple lead status sheet |
| Weak search visibility | Publish helpful local content and keep your Google Business Profile active |
| Copying competitors' claims | Use only claims you can prove, especially about reviews and results |

## 16. Open questions to settle before build

1. Final brand name spelling, domain, and logo
2. Which city or region are you targeting first?
3. Will the site be English only at launch?
4. Will you list all agency services, or lead mainly with the QR menu product?
5. Do you have any client or pilot restaurant willing to be a named case study?
6. Which WhatsApp number will receive website inquiries?
