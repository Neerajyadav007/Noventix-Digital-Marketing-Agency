import {ArrowRight, Check} from 'lucide-react';
import {AGENCY_SERVICES, IMAGES, buildWhatsAppLink, type RoutePath} from '../data/content';
import ImageWithFallback from '../components/ImageWithFallback';

interface ServicesPageProps {
  onNavigate: (path: RoutePath) => void;
}

export default function ServicesPage({onNavigate}: ServicesPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-12 space-y-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <p className="text-sm font-medium text-blue-700">
            Noventix &middot; Web, apps, automation and marketing
          </p>
          <h1 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold tracking-tight text-slate-900">
            Websites, applications, automation and marketing that fit your business
          </h1>
          <p className="text-base text-slate-600 leading-relaxed">
            For local businesses that want a clear website, useful tools, less manual work and steady enquiries.
          </p>
          <div className="pt-1 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Request a callback</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
            <ImageWithFallback
              src={IMAGES.studioWorkspace}
              alt="Noventix digital marketing team collaborating inside the agency workspace"
              fallbackLabel="Noventix Agency Studio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {AGENCY_SERVICES.map((service) => (
          <section
            key={service.number}
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
          >
            <div className="aspect-[16/9] overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
              <ImageWithFallback
                src={service.image}
                alt={service.imageAlt}
                fallbackLabel={service.title}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-slate-500">
                  {service.number}. {service.audience}
                </p>
                <h2 className="font-display text-2xl font-bold text-slate-900">{service.title}</h2>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{service.description}</p>
              <div className="space-y-2 pt-1">
                <p className="text-xs font-semibold text-slate-900">What is included:</p>
                <ul className="space-y-2">
                  {service.included.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-200 space-y-3">
              <p className="text-xs text-slate-600">
                <span className="font-semibold text-slate-900">Expected outcome:</span> {service.outcome}
              </p>
              <a
                href={buildWhatsAppLink(
                  `Hi Noventix, I want to inquire about ${service.title} for my business.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800"
              >
                <span>Inquire on WhatsApp</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
