import {useState} from 'react';
import {ArrowRight, AppWindow, Check, ChevronDown, Code2, Megaphone, MessageCircle, QrCode, Workflow} from 'lucide-react';
import {
  BLOG_POSTS,
  BRAND,
  CASE_STUDIES,
  HOME_BLOG_SLUGS,
  HOME_FAQS,
  HOME_SERVICES,
  IMAGES,
  buildWhatsAppLink,
  type RoutePath,
} from '../data/content';
import ImageWithFallback from '../components/ImageWithFallback';
import LeadForm from '../components/LeadForm';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

const serviceIcons = {
  web: Code2,
  app: AppWindow,
  automation: Workflow,
  marketing: Megaphone,
};

export default function HomePage({onNavigate}: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const featuredPosts = BLOG_POSTS.filter((post) => HOME_BLOG_SLUGS.includes(post.slug));

  return (
    <div className="space-y-20 pb-8">
      {/* 1. Hero Section */}
      <section className="pt-10 md:pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-2">
              <p className="text-sm font-medium text-blue-700">
                Noventix &middot; Web, apps, automation and marketing
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-slate-900 leading-[1.1]">
                Websites, apps and automation that help local businesses grow.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                We build websites and applications, set up automation for repetitive work, and run digital marketing that brings enquiries.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})}
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 active:scale-[0.985] rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>See services</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>

                <a
                  href={buildWhatsAppLink(
                    'Hi Noventix, I want to know about your web, app, automation and marketing services.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 active:scale-[0.985] rounded-lg transition-all duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

            </div>

            <div className="lg:col-span-6">
              <div className="h-64 sm:h-80 lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src={IMAGES.studioWorkspace}
                  alt="Noventix team reviewing websites, ads and local search work"
                  fallbackLabel="Noventix Digital Services"
                  loading="eager"
                  priority
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Proof Strip (4-column KPI strip in full-width row below split) */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <div className="p-5 sm:p-6">
              <p className="font-display text-2xl font-bold text-slate-900">Websites</p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Mobile-first pages that answer what you do
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-2xl font-bold text-slate-900">Apps</p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Built around how your team works
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-2xl font-bold text-slate-900">Automation</p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Fewer manual steps in your day
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-display text-2xl font-bold text-slate-900">Marketing</p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Local search, social and ads
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Services */}
      <section id="services" className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8 scroll-mt-6">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Services for the work behind your business
          </h2>
          <p className="text-base text-slate-600">
            Websites, applications, automation and the marketing that brings people to them.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HOME_SERVICES.map((service) => {
            const Icon = serviceIcons[service.id];
            return (
              <article
                key={service.id}
                className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-blue-700">Noventix &middot; Services</span>
                    <Icon className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-slate-900">{service.title}</h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">{service.description}</p>
                  <p className="text-sm text-slate-600 leading-relaxed">{service.detail}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-slate-700 pt-1">
                    {service.included.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200">
                  <a
                    href={buildWhatsAppLink(service.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
                  >
                    <span>Ask about {service.title.toLowerCase()}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="text-xs font-medium text-blue-700 flex items-center gap-2">
              <QrCode className="w-4 h-4" aria-hidden="true" />
              For restaurants and cafes
            </p>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Need a QR menu as well?
            </h3>
            <p className="text-sm text-slate-600">
              The QR menu, table ordering and review flow are available separately.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/qr-menu')}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg whitespace-nowrap cursor-pointer"
          >
            <span>Explore the QR menu</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* 3. Who we work with */}
      <section className="bg-slate-50 border-y border-slate-200 py-14">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-5">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Who we work with
          </h2>
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
            We work with local businesses in India: restaurants, cafes, cloud kitchens, clinics, salons, coaching institutes and retail stores. Some start with a website or an application; others come to us to automate a repeated task or improve their local search presence. If your customers reach you on a phone, the first step is usually the same: make the next action obvious.
          </p>
          <p className="text-base text-slate-600 leading-relaxed max-w-3xl">
            The QR menu system remains available for restaurants that want table QR codes, table ordering and a Google review request for every guest. It can run alongside your marketing work.
          </p>
        </div>
      </section>

      {/* 4. How we work */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              How we work with you
            </h2>
            <p className="text-base text-slate-600">
              A clear process from the first conversation to launch, whatever service you need.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-slate-200 rounded-xl p-6 space-y-3 bg-slate-50/50">
              <p className="font-mono tabular-nums text-sm font-semibold text-blue-700">01</p>
              <h3 className="font-display text-lg font-bold text-slate-900">
                We talk about the goal
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Tell us what is slowing the business down. We suggest the service that fits first.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 space-y-3 bg-slate-50/50">
              <p className="font-mono tabular-nums text-sm font-semibold text-blue-700">02</p>
              <h3 className="font-display text-lg font-bold text-slate-900">
                We scope and build
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We plan the work, build the website, application or automation, and set up the marketing.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 space-y-3 bg-slate-50/50">
              <p className="font-mono tabular-nums text-sm font-semibold text-blue-700">03</p>
              <h3 className="font-display text-lg font-bold text-slate-900">
                We launch and report
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We go live, then share what is happening in plain language.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Case Studies Template */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Case study template
            </h2>
            <p className="text-base text-slate-600">
              Real results appear here only with written permission from the restaurant.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/case-studies')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
          >
            <span>Read all case studies</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CASE_STUDIES.map((study) => (
            <article
              key={study.slug}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden">
                  <ImageWithFallback
                    src={study.image}
                    alt={study.imageAlt}
                    fallbackLabel={study.client}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-3">
                  <p className="text-xs text-slate-500">
                    {study.tag} &middot; {study.city}
                  </p>
                  <p className="font-display text-xl font-bold text-slate-900 tabular-nums">
                    {study.headlineMetric}
                  </p>
                  <h3 className="text-base font-semibold text-slate-800">{study.client}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">&ldquo;{study.quote}&rdquo;</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-2">
                <p className="text-xs font-medium text-slate-500">{study.quoteAuthor}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. From the blog */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              From the blog
            </h2>
            <p className="text-base text-slate-600">
              Short guides on digital marketing, QR menus, websites, applications and automation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/blog')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 whitespace-nowrap cursor-pointer"
          >
            <span>View all guides</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPosts.map((post) => (
            <a
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col hover:border-blue-300 transition-colors"
            >
              <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden">
                <ImageWithFallback
                  src={post.image}
                  alt={post.imageAlt}
                  fallbackLabel={post.title}
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 space-y-2 flex-1">
                <p className="text-xs text-slate-500">
                  {post.category} &middot; {post.readTime}
                </p>
                <h3 className="font-display text-lg font-bold text-slate-900 leading-snug">
                  {post.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
              </div>
              <div className="px-6 pb-6 pt-2">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700">
                  Read article
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 7. FAQ + Final Conversion Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Common questions from owners
              </h2>
              <p className="text-base text-slate-600">
                Straight answers about our services, where we work and how we build.
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200">
              {HOME_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 text-left hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-sm sm:text-base font-semibold text-slate-900">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-500 shrink-0 transition-transform duration-150 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-5 text-sm text-slate-600 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
              <button
                type="button"
                onClick={() => onNavigate('/blog')}
                className="font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
              >
                Read our guides &rarr;
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/about')}
                className="font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Meet {BRAND.founderName} &amp; the team &rarr;
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <LeadForm
              sourcePage="/"
              heading="Tell us what you need"
              subheading="Leave your number and we will call you back about the service you are looking for."
              submitLabel="Request a callback"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
