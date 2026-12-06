import {useState} from 'react';
import {ArrowRight, Check, MessageCircle, ShieldCheck, Smartphone, Star} from 'lucide-react';
import {DEMO_RESTAURANT, PRICING_PLANS, buildWhatsAppLink, type RoutePath} from '../data/content';

interface QrMenuPageProps {
  onNavigate: (path: RoutePath) => void;
}

type MockTab = 'menu' | 'rating' | 'counter';

export default function QrMenuPage({onNavigate}: QrMenuPageProps) {
  const [mockTab, setMockTab] = useState<MockTab>('menu');

  return (
    <div className="space-y-20 pb-8">
      {/* Product Hero */}
      <section className="pt-10 md:pt-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-medium text-blue-700">
                Noventix QR Menu &middot; Built for Indian Dining Rooms
              </p>
              <h1 className="font-display text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight text-slate-900 leading-[1.1]">
                Turn every table scan into faster orders and steady Google reviews.
              </h1>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Stop paying for menu reprints every time prices shift, and stop losing repeat beverage orders during weekend rush. Give guests a crisp 2-second mobile menu and a polite, compliant review flow.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('/demo')}
                  className="group nvx-cta-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg whitespace-nowrap cursor-pointer"
                >
                  <span>Try Live Interactive Demo</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>
                <a
                  href={buildWhatsAppLink(
                    'Hi Noventix, I want to start the 30-day pilot for the QR Menu system at my restaurant.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="nvx-cta-btn inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                  <span>Start 30-day pilot on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Interactive Phone Mockup Switcher */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4">
                <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                  {(
                    [
                      {id: 'menu', label: 'Guest Menu'},
                      {id: 'rating', label: 'Rating Flow'},
                      {id: 'counter', label: 'Counter View'},
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMockTab(tab.id)}
                      className={`flex-1 py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        mockTab === tab.id
                          ? 'bg-white text-slate-900 shadow-sm'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                {mockTab === 'menu' && (
                  <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2.5">
                      <div>
                        <p className="font-display text-sm font-bold text-slate-900">
                          {DEMO_RESTAURANT.name}
                        </p>
                        <p className="text-xs text-slate-500">Table 04 &middot; Instant browser menu</p>
                      </div>
                      <Smartphone className="w-4 h-4 text-blue-700" aria-hidden="true" />
                    </div>
                    <div className="space-y-2.5">
                      {DEMO_RESTAURANT.dishes.slice(0, 3).map((dish) => (
                        <div
                          key={dish.id}
                          className="bg-white border border-slate-200 rounded-lg p-3 flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 truncate">{dish.name}</p>
                            <p className="text-xs text-slate-500 truncate">{dish.category}</p>
                          </div>
                          <span className="font-mono tabular-nums text-xs font-semibold text-slate-900 shrink-0">
                            ₹{dish.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {mockTab === 'rating' && (
                  <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3">
                    <p className="font-display text-sm font-bold text-slate-900">
                      How was your meal today?
                    </p>
                    <div className="flex items-center gap-1.5 text-amber-500">
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                      <Star className="w-5 h-5 fill-current" />
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Guests always see a direct button to post on Google. Low ratings (1–3 stars) also open an optional private note sent straight to the manager&apos;s WhatsApp.
                    </p>
                    <div className="pt-1 flex gap-2">
                      <span className="px-3 py-1.5 text-xs font-semibold bg-blue-700 text-white rounded-md">
                        Post on Google
                      </span>
                      <span className="px-3 py-1.5 text-xs font-medium bg-white border border-slate-200 text-slate-700 rounded-md">
                        Message Manager
                      </span>
                    </div>
                  </div>
                )}

                {mockTab === 'counter' && (
                  <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3">
                    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                      <p className="font-display text-sm font-bold text-slate-900">Counter Queue</p>
                      <span className="text-xs font-mono text-slate-500">app.noventix.in</span>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-slate-900">
                        <span>Table 04 &middot; ORD-402</span>
                        <span className="font-mono tabular-nums">₹290</span>
                      </div>
                      <p className="text-xs text-slate-600">2x Masala Chai, 1x Bun Maska</p>
                    </div>
                    <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1">
                      <div className="flex justify-between text-xs font-semibold text-slate-900">
                        <span>Private Manager Alert</span>
                        <span className="text-amber-700">2 Stars</span>
                      </div>
                      <p className="text-xs text-slate-600">Table 07 chai arrived lukewarm during rush.</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem -> Solution */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          What changes when you switch from paper PDFs to Noventix
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Without a proper QR system
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li>&bull; Slow 15 MB PDFs that force guests to pinch-zoom on weak indoor 4G</li>
              <li>&bull; ₹5,000+ spent every quarter reprinting laminated menus when milk or paneer prices shift</li>
              <li>&bull; Great diners walk out happy without ever leaving a Google review</li>
              <li>&bull; Unhappy tables stay silent at the counter and post a 1-star review from home</li>
            </ul>
          </div>

          <div className="bg-white border border-blue-200 rounded-xl p-6 sm:p-8 space-y-4">
            <h3 className="font-display text-lg font-bold text-slate-900">
              With Noventix on your tables
            </h3>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Mobile-first menu loads in under 2 seconds with veg/non-veg filters</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Mark out-of-stock dishes or update prices from your phone in 10 seconds</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Table-numbered orders arrive on your counter screen with zero commission</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                <span>Every guest gets a Google review invite + instant private feedback option</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Compliant Review Model Statement */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-2">
            <div className="flex items-center gap-2 text-emerald-700 text-sm font-semibold">
              <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              <span>100% Google-Policy Compliant Review Model</span>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              Every customer is invited to leave a Google review — never hidden or gated
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Google suspends profiles that block 1–3 star customers from seeing the Google review link (review gating). Noventix keeps your profile safe: every guest always sees the public Google review link, and low ratings also display a private feedback box routed straight to your WhatsApp so you can solve their issue before they leave.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('/demo')}
              className="px-5 py-3 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Test the Rating Flow in Live Demo
            </button>
          </div>
        </div>
      </section>

      {/* Objection Handling */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Practical answers to common objections
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              &ldquo;Can&apos;t I just use a free QR code with a PDF?&rdquo;
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Free QR tools just point to a heavy PDF. Guests hate zooming on small screens, you still cannot mark items out of stock cleanly, and you get zero table ordering or private feedback routing.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              &ldquo;Will my counter staff struggle with software?&rdquo;
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              No. We upload your entire menu for you and run a 25-minute live training session with your stewards and cashier. If they use WhatsApp, they can use the Noventix counter screen.
            </p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h3 className="font-display text-base font-bold text-slate-900">
              &ldquo;What about guests who dislike phones?&rdquo;
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Keep 3 printed menus at the cash counter for senior guests or anyone without battery. Even if 80% of tables scan QR, you save hours of waiter legwork every weekend.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Summary CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-bold text-slate-900">
              Simple monthly plans starting at ₹{PRICING_PLANS[0].monthlyInr}/mo (+ GST)
            </h2>
            <p className="text-sm sm:text-base text-slate-600">
              Includes a 30-day pilot period. Billed monthly via GST invoice or UPI payment link.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/pricing')}
              className="px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Compare Plans &amp; Pricing
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-5 py-3 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Start 30-Day Pilot
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
