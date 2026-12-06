import {useState} from 'react';
import {Check} from 'lucide-react';
import {
  PRICING_ADDONS,
  PRICING_COMPARISON_ROWS,
  PRICING_PLANS,
  buildWhatsAppLink,
  type RoutePath,
} from '../data/content';

interface PricingPageProps {
  onNavigate: (path: RoutePath) => void;
}

export default function PricingPage({onNavigate}: PricingPageProps) {
  const [dailyCovers, setDailyCovers] = useState(65);
  const [tablesCount, setTablesCount] = useState(14);

  // Realistic review velocity estimator: ~5% of dining tables/parties leave a review when prompted at table
  const estimatedMonthlyParties = Math.round((dailyCovers / 2.4) * 30);
  const estimatedExtraReviews = Math.max(8, Math.round(estimatedMonthlyParties * 0.055));
  const annualPrintSavings = tablesCount * 4 * 150; // ~4 reprints/year x ~Rs 150/menu

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-12 space-y-16">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-medium text-blue-700">
          Transparent INR Pricing &middot; 30-Day Pilot Available
        </p>
        <h1 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold tracking-tight text-slate-900">
          Simple plans built for Indian restaurants and cafes
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          All prices are in Indian Rupees (INR). 18% GST applies extra on invoices. Zero per-order commissions—billed monthly via GST invoice or UPI payment link.
        </p>
      </div>

      {/* Three Plan Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {PRICING_PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6 bg-white ${
              plan.recommended
                ? 'border-2 border-blue-700 shadow-sm'
                : 'border border-slate-200'
            }`}
          >
            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-blue-700">
                  {plan.recommended ? 'Most Popular · ' : ''}
                  {plan.tagline}
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900">{plan.name}</h2>
              </div>

              <div className="pt-2 pb-4 border-b border-slate-200 space-y-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="font-display text-3xl font-bold text-slate-900 tabular-nums">
                    ₹{plan.monthlyInr.toLocaleString('en-IN')}
                  </span>
                  <span className="text-sm text-slate-500">/ month + GST</span>
                </div>
                <p className="text-xs text-slate-500 tabular-nums">
                  One-time onboarding &amp; setup fee: ₹{plan.setupFeeInr.toLocaleString('en-IN')} (+ GST)
                </p>
              </div>

              <p className="text-sm text-slate-600 leading-relaxed">{plan.summary}</p>

              <ul className="space-y-2.5 pt-1">
                {plan.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 space-y-2">
              <a
                href={buildWhatsAppLink(
                  `Hi Noventix, I want to start the ${plan.name} plan (₹${plan.monthlyInr}/mo) for my restaurant.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className={`nvx-cta-btn w-full inline-flex items-center justify-center py-3 px-4 text-sm font-semibold rounded-lg whitespace-nowrap ${
                  plan.recommended
                    ? 'bg-blue-700 hover:bg-blue-800 text-white'
                    : 'bg-slate-900 hover:bg-slate-800 text-white'
                }`}
              >
                Start 30-Day Pilot ({plan.name})
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Feature Comparison Table */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-bold text-slate-900">
          Plan feature comparison
        </h2>
        <div className="bg-white border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700">
                <th className="py-3.5 px-5">Capability</th>
                <th className="py-3.5 px-5">Starter</th>
                <th className="py-3.5 px-5 text-blue-700">Pro</th>
                <th className="py-3.5 px-5">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {PRICING_COMPARISON_ROWS.map((row) => (
                <tr key={row.feature} className="hover:bg-slate-50/60">
                  <td className="py-3.5 px-5 font-medium text-slate-900">{row.feature}</td>
                  <td className="py-3.5 px-5 text-slate-600 tabular-nums">{row.starter}</td>
                  <td className="py-3.5 px-5 text-slate-900 font-medium tabular-nums">{row.pro}</td>
                  <td className="py-3.5 px-5 text-slate-600 tabular-nums">{row.growth}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ROI / Extra Reviews Estimator + Add-ons */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-slate-900">
              Estimate your monthly review &amp; print savings
            </h2>
            <p className="text-sm text-slate-600">
              Conservative projection assuming 5.5% of dining tables complete the 15-second review prompt.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            <div>
              <div className="flex justify-between text-sm font-medium text-slate-800 mb-1.5">
                <label htmlFor="daily-covers-slider">Average guests served per day</label>
                <span className="font-mono tabular-nums font-bold">{dailyCovers} guests</span>
              </div>
              <input
                id="daily-covers-slider"
                type="range"
                min={20}
                max={300}
                step={5}
                value={dailyCovers}
                onChange={(e) => setDailyCovers(Number(e.target.value))}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm font-medium text-slate-800 mb-1.5">
                <label htmlFor="tables-slider">Number of dine-in tables</label>
                <span className="font-mono tabular-nums font-bold">{tablesCount} tables</span>
              </div>
              <input
                id="tables-slider"
                type="range"
                min={4}
                max={60}
                step={2}
                value={tablesCount}
                onChange={(e) => setTablesCount(Number(e.target.value))}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-3 border-t border-slate-200">
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <p className="font-mono tabular-nums text-2xl font-bold text-blue-700">
                +{estimatedExtraReviews}
              </p>
              <p className="text-xs text-slate-600 mt-1">Estimated extra Google reviews / month</p>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
              <p className="font-mono tabular-nums text-2xl font-bold text-slate-900">
                ₹{annualPrintSavings.toLocaleString('en-IN')}
              </p>
              <p className="text-xs text-slate-600 mt-1">Estimated annual menu print savings</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <h2 className="font-display text-xl font-bold text-slate-900">Optional Add-ons</h2>
            <ul className="divide-y divide-slate-200">
              {PRICING_ADDONS.map((addon) => (
                <li key={addon.name} className="py-3 flex items-center justify-between gap-4 text-sm">
                  <span className="text-slate-700">{addon.name}</span>
                  <span className="font-mono tabular-nums font-semibold text-slate-900 whitespace-nowrap">
                    {addon.price}
                  </span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-slate-500 leading-relaxed pt-1">
              Note: Digital marketing retainers (Social Media Reels, Meta/Google Ads, full website projects) are quoted separately based on monthly deliverables.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="w-full py-3 px-4 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
          >
            Request Custom Multi-Branch or Agency Quote
          </button>
        </div>
      </div>
    </div>
  );
}
