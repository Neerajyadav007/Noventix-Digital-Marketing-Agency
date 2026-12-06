import {useState} from 'react';
import {ArrowRight, ChevronDown, MessageCircle, QrCode, TrendingUp} from 'lucide-react';
import {
  BRAND,
  CASE_STUDIES,
  HOME_FAQS,
  IMAGES,
  buildWhatsAppLink,
  type RoutePath,
} from '../data/content';
import ImageWithFallback from '../components/ImageWithFallback';
import LeadForm from '../components/LeadForm';

interface HomePageProps {
  onNavigate: (path: RoutePath) => void;
}

export default function HomePage({onNavigate}: HomePageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-20 pb-8">
      {/* 1. Hero Section */}
      <section className="pt-10 md:pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6 py-2">
              <p className="text-sm font-medium text-blue-700">
                Noventix &middot; Jaipur, Rajasthan &amp; Pan-India Restaurant Growth
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-slate-900 leading-[1.1]">
                More Google reviews, faster table orders, and steady local walk-ins.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                We help restaurants, cafes, and local businesses in Jaipur and across India turn everyday footfall into verified Google reviews, faster table service, and measurable inquiries.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/demo')}
                  className="group inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 active:scale-[0.985] rounded-lg transition-all duration-150 whitespace-nowrap cursor-pointer"
                >
                  <span>See live demo</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>

                <a
                  href={buildWhatsAppLink(
                    'Hi Noventix, I visited your homepage and want to try the QR menu demo or discuss marketing in Jaipur.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 active:scale-[0.985] rounded-lg transition-all duration-150 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              <p className="text-xs text-slate-500">
                Starts at ₹999/month + GST &middot; 30-day pilot program for restaurants &amp; cafes
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="h-64 sm:h-80 lg:h-full rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <ImageWithFallback
                  src={IMAGES.heroQr}
                  alt="Tabletop QR menu standee beside masala chai and sourdough toast in a modern Indian cafe"
                  fallbackLabel="Chai & Spice QR Standee Preview"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Proof Strip (4-column KPI strip in full-width row below split) */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border border-slate-200 bg-white rounded-xl divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            <div className="p-5 sm:p-6">
              <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">48 hrs</p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Menu digitization &amp; QR launch turnaround
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">+46</p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Google reviews added in 60-day bistro pilot
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">0%</p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Per-order commission on table QR orders
              </p>
            </div>
            <div className="p-5 sm:p-6">
              <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">30 days</p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                Pilot period before long-term commitment
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Two Core Offers */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="max-w-2xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            Two practical ways we help local businesses grow
          </h2>
          <p className="text-base text-slate-600">
            Start with our QR menu and review product for your dining room, or partner with our agency team for local search, reels, and ads.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Offer 1: QR Menu Product (wider emphasis) */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-blue-700">
                  Product &middot; For Restaurants, Cafes &amp; Cloud Kitchens
                </span>
                <QrCode className="w-5 h-5 text-blue-700 shrink-0" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                QR Menu, Table Ordering &amp; Google Review Flow
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Guests scan the table standee, browse a fast mobile menu without installing an app, place add-on orders to your counter screen, and get invited to leave a Google review—while low ratings alert your WhatsApp privately first.
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-slate-700 pt-1">
                <li>&bull; Edit dishes &amp; prices in seconds</li>
                <li>&bull; Compliant Google review workflow</li>
                <li>&bull; Table-wise counter dashboard</li>
                <li>&bull; Instant WhatsApp low-rating alerts</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/qr-menu')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Explore QR Menu</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/pricing')}
                className="inline-flex items-center px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                View INR Pricing
              </button>
            </div>
          </div>

          {/* Offer 2: Agency Services */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-medium text-slate-500">
                  Agency &middot; For Clinics, Salons, Retail &amp; Hospitality
                </span>
                <TrendingUp className="w-5 h-5 text-slate-700 shrink-0" aria-hidden="true" />
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900">
                Local Digital Marketing Services
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Straightforward marketing retainers built around phone calls, Google Maps directions, and WhatsApp inquiries—not vanity impressions.
              </p>
              <ul className="space-y-2 text-sm text-slate-700 pt-1">
                <li>01. Google Business Profile &amp; Local SEO</li>
                <li>02. Social Media &amp; Short-Form Reels</li>
                <li>03. Meta &amp; Google Performance Ads</li>
                <li>04. Fast Mobile-First Business Websites</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>View All Services</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How It Works (3 steps) */}
      <section className="bg-white border-y border-slate-200 py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              How the 30-day restaurant pilot works
            </h2>
            <p className="text-base text-slate-600">
              Zero technical work for your team. Send your menu on WhatsApp and go live across your tables within 48 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-slate-200 rounded-xl p-6 space-y-3 bg-slate-50/50">
              <p className="font-mono tabular-nums text-sm font-semibold text-blue-700">01</p>
              <h3 className="font-display text-lg font-bold text-slate-900">
                We set up your menu &amp; table QRs
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Share your current menu PDF or photos. We upload every item, set veg/non-veg tags, generate table-numbered QR artwork, and train your counter staff in 25 minutes.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 space-y-3 bg-slate-50/50">
              <p className="font-mono tabular-nums text-sm font-semibold text-blue-700">02</p>
              <h3 className="font-display text-lg font-bold text-slate-900">
                You go live on tables immediately
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Guests scan the standee with any phone camera. Your menu loads in under 2 seconds on 4G, and repeat orders land right on your counter screen.
              </p>
            </div>

            <div className="border border-slate-200 rounded-xl p-6 space-y-3 bg-slate-50/50">
              <p className="font-mono tabular-nums text-sm font-semibold text-blue-700">03</p>
              <h3 className="font-display text-lg font-bold text-slate-900">
                You get reviews &amp; private alerts
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                After dining, guests tap to rate their meal. Every diner gets a direct Google Review link, while 1–3 star feedback also triggers an instant WhatsApp alert to the owner.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Pilot Results & Case Studies */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Measured outcomes from pilot partners &amp; clients
            </h2>
            <p className="text-base text-slate-600">
              Real operational changes documented during 45-to-90-day engagements.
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

      {/* 5. FAQ + Final Conversion Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Common questions from owners
              </h2>
              <p className="text-base text-slate-600">
                Straight answers about setup, Google review rules, staff training, and billing.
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
                Read restaurant growth guides &rarr;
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
              heading="Start your 30-day pilot"
              subheading="Want a sample menu built for your restaurant, or a local marketing audit? Leave your number below."
              submitLabel="Request Free Setup Call"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
