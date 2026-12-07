import {ArrowRight, MapPin, MessageCircle} from 'lucide-react';
import {BRAND, IMAGES, buildWhatsAppLink, type RoutePath} from '../data/content';
import ImageWithFallback from '../components/ImageWithFallback';

interface AboutPageProps {
  onNavigate: (path: RoutePath) => void;
}

export default function AboutPage({onNavigate}: AboutPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-12 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-7 space-y-5">
          <p className="text-sm font-medium text-blue-700">
            About Noventix &middot; {BRAND.city}
          </p>
          <h1 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold tracking-tight text-slate-900">
            Built after watching great local restaurants lose customers to slow menus and silent Google profiles
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            Noventix started as a local digital marketing agency in Jaipur, Rajasthan helping clinics, cafes, and retail businesses fix their Google Maps visibility and ad funnels.
          </p>
          <p className="text-base text-slate-600 leading-relaxed">
            Working with restaurant owners every week showed us the same two gaps: printed menus cost too much to update, and happy diners rarely leave Google reviews unless the prompt happens right at the table. So we engineered our own lightweight QR menu, ordering, and compliant review system—built to load fast on any Android phone over 4G.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('/demo')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Try the QR Menu Demo</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={buildWhatsAppLink('Hi Noventix, I read the Noventix story and want to talk about my business.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-900 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" aria-hidden="true" />
              <span>Message the Founder</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="aspect-[3/4] max-w-md mx-auto rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <ImageWithFallback
              src={IMAGES.founderPortrait}
              alt={`${BRAND.founderName}, ${BRAND.founderRole}, inside the Noventix studio`}
              fallbackLabel={BRAND.founderName}
              className="w-full h-full object-cover"
            />
          </div>
          <p className="text-xs text-slate-500 text-center mt-3">
            {BRAND.founderName} &middot; {BRAND.founderRole}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">Honest claims only</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            We share realistic pilot figures and never promise overnight viral fame or fake 5-star reviews.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <h2 className="font-display text-lg font-bold text-slate-900">Separate, reliable platform</h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Your restaurant menus run on dedicated subdomains ({BRAND.menuUrl} and {BRAND.appUrl}) isolated from marketing updates.
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
          <div className="flex items-center gap-1.5 text-slate-900 font-display text-lg font-bold">
            <MapPin className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
            <span>Where we work</span>
          </div>
          <p className="text-sm text-slate-600 leading-relaxed">
            {BRAND.serviceArea}. Email us anytime at{' '}
            <a href={`mailto:${BRAND.email}`} className="text-blue-700 hover:underline">
              {BRAND.email}
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
