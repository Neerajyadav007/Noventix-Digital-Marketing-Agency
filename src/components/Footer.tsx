import {BRAND, buildWhatsAppLink, type RoutePath} from '../data/content';

interface FooterProps {
  onNavigate: (path: RoutePath) => void;
}

export default function Footer({onNavigate}: FooterProps) {
  const linkClass =
    'text-sm text-slate-600 hover:text-slate-900 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 rounded-sm';

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-white border-t border-slate-200 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-slate-200">
          <div className="md:col-span-1 space-y-3">
            <a
              href="/"
              onClick={(e) => handleNav(e, '/')}
              className="font-display text-xl font-bold tracking-tight text-slate-900 inline-block"
            >
              {BRAND.name}
            </a>
            <p className="text-sm text-slate-600 leading-relaxed">
              Digital marketing agency and restaurant QR menu platform helping local businesses earn more reviews, orders, and walk-ins.
            </p>
            <p className="text-xs text-slate-500">{BRAND.city}</p>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">Product &amp; Agency</h3>
            <ul className="space-y-2.5">
              <li><a href="/qr-menu" onClick={(e) => handleNav(e, '/qr-menu')} className={linkClass}>QR Menu System</a></li>
              <li><a href="/demo" onClick={(e) => handleNav(e, '/demo')} className={linkClass}>Live Restaurant Demo</a></li>
              <li><a href="/pricing" onClick={(e) => handleNav(e, '/pricing')} className={linkClass}>Pricing (INR)</a></li>
              <li><a href="/services" onClick={(e) => handleNav(e, '/services')} className={linkClass}>Marketing Services</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">Company &amp; Resources</h3>
            <ul className="space-y-2.5">
              <li><a href="/case-studies" onClick={(e) => handleNav(e, '/case-studies')} className={linkClass}>Case Studies</a></li>
              <li><a href="/blog" onClick={(e) => handleNav(e, '/blog')} className={linkClass}>Blog &amp; Guides</a></li>
              <li><a href="/about" onClick={(e) => handleNav(e, '/about')} className={linkClass}>About Noventix</a></li>
              <li><a href="/contact" onClick={(e) => handleNav(e, '/contact')} className={linkClass}>Contact &amp; Book a Call</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-slate-900">Direct Contact</h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <a
                  href={buildWhatsAppLink('Hi Noventix, I have a question from your website footer.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 font-medium hover:text-emerald-800 transition-colors"
                >
                  WhatsApp: {BRAND.whatsappDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className={linkClass}>
                  {BRAND.email}
                </a>
              </li>
              <li className="text-xs text-slate-500 pt-1">
                Platform subdomains: {BRAND.appUrl} &middot; {BRAND.menuUrl}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} {BRAND.name}. Built in India for restaurants &amp; local businesses.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="/privacy" onClick={(e) => handleNav(e, '/privacy')} className="hover:text-slate-900 transition-colors">
              Privacy Policy
            </a>
            <a href="/terms" onClick={(e) => handleNav(e, '/terms')} className="hover:text-slate-900 transition-colors">
              Terms of Service
            </a>
            <a href="/refund-policy" onClick={(e) => handleNav(e, '/refund-policy')} className="hover:text-slate-900 transition-colors">
              Refund Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
