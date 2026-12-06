import {BRAND} from '../data/content';

interface LegalPageProps {
  page: 'privacy' | 'terms' | 'refund';
}

export default function LegalPages({page}: LegalPageProps) {
  if (page === 'privacy') {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-12 space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <p className="text-xs text-slate-500">Legal &middot; Updated December 2026</p>
          <h1 className="font-display text-3xl font-bold text-slate-900">Privacy Policy</h1>
        </div>
        <div className="space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
          <p>
            {BRAND.name} (&ldquo;we&rdquo;, &ldquo;our&rdquo;) respects your privacy and handles inquiry data in accordance with the Digital Personal Data Protection (DPDP) Act, India.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900">1. Information we collect</h2>
          <p>
            When you submit an inquiry form or book a discovery call on {BRAND.domain}, we collect your name, phone/WhatsApp number, business name, city, and project notes solely to respond to your request.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900">2. How we use phone numbers</h2>
          <p>
            We use your phone number strictly to call or message you on WhatsApp regarding the service or QR menu pilot you requested. We never sell or rent your contact data to third-party brokers.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900">3. Cookies &amp; analytics</h2>
          <p>
            We may use privacy-conscious page analytics to understand which guides and product pages are helpful. You can limit storage via the cookie consent notice.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900">4. Data deletion requests</h2>
          <p>
            To update or delete your inquiry details, email{' '}
            <a href={`mailto:${BRAND.email}`} className="text-blue-700 underline">
              {BRAND.email}
            </a>{' '}
            with your phone number or business name.
          </p>
        </div>
      </div>
    );
  }

  if (page === 'terms') {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-12 space-y-6">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <p className="text-xs text-slate-500">Legal &middot; Updated December 2026</p>
          <h1 className="font-display text-3xl font-bold text-slate-900">Terms of Service</h1>
        </div>
        <div className="space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
          <p>
            These terms govern your use of {BRAND.domain} and subscription or marketing proposals issued by {BRAND.name}.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900">1. QR Menu Platform Access</h2>
          <p>
            QR menu subscriptions operate on {BRAND.appUrl} and {BRAND.menuUrl}. Restaurants remain responsible for menu item pricing, allergen disclosures, FSSAI compliance, and food fulfillment.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900">2. Billing &amp; Taxes</h2>
          <p>
            All quoted INR prices exclude 18% GST unless stated otherwise. Invoices are payable via UPI payment link or bank transfer prior to each billing cycle.
          </p>
          <h2 className="font-display text-xl font-bold text-slate-900">3. Google Review Compliance</h2>
          <p>
            Clients agree not to incentivize reviews with free items or discounts and agree to keep the public Google review link accessible to all diners regardless of rating.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-12 space-y-6">
      <div className="space-y-2 border-b border-slate-200 pb-6">
        <p className="text-xs text-slate-500">Legal &middot; Updated December 2026</p>
        <h1 className="font-display text-3xl font-bold text-slate-900">
          Refund &amp; 30-Day Pilot Policy
        </h1>
      </div>
      <div className="space-y-5 text-sm sm:text-base text-slate-600 leading-relaxed">
        <h2 className="font-display text-xl font-bold text-slate-900">1. 30-Day Restaurant Pilot</h2>
        <p>
          If your QR menu setup is not delivered within 72 hours of receiving your menu files, or if technical issues prevent tables from scanning during your first 30 days, you may request a full refund of that month&apos;s software fee.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900">2. Hardware &amp; Custom Photography</h2>
        <p>
          Printed acrylic standees and completed on-site food photography sessions are non-refundable once printed or shot.
        </p>
        <h2 className="font-display text-xl font-bold text-slate-900">3. Marketing Retainers</h2>
        <p>
          Monthly agency retainers may be cancelled with 15 days&apos; written notice before the next billing date. Ad spend paid directly to Meta or Google is non-refundable by {BRAND.name}.
        </p>
      </div>
    </div>
  );
}
