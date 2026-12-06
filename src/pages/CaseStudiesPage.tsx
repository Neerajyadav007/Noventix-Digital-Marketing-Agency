import {useState} from 'react';
import {ArrowLeft, ArrowRight, CheckCircle2} from 'lucide-react';
import {CASE_STUDIES, type CaseStudyItem, type RoutePath} from '../data/content';
import ImageWithFallback from '../components/ImageWithFallback';

interface CaseStudiesPageProps {
  onNavigate: (path: RoutePath) => void;
}

export default function CaseStudiesPage({onNavigate}: CaseStudiesPageProps) {
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const activeStudy: CaseStudyItem | undefined = CASE_STUDIES.find((c) => c.slug === selectedSlug);

  if (activeStudy) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-12 space-y-8">
        <button
          type="button"
          onClick={() => setSelectedSlug(null)}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all case studies</span>
        </button>

        <div className="space-y-3">
          <p className="text-xs font-medium text-slate-500">
            {activeStudy.tag} &middot; {activeStudy.city} &middot; {activeStudy.engagement}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">
            {activeStudy.client}: {activeStudy.headlineMetric}
          </h1>
        </div>

        <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
          <ImageWithFallback
            src={activeStudy.image}
            alt={activeStudy.imageAlt}
            fallbackLabel={activeStudy.client}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">The Problem</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{activeStudy.problem}</p>
          </div>
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900">What Noventix Did</h2>
            <p className="text-sm text-slate-600 leading-relaxed">{activeStudy.solution}</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-xl font-bold text-slate-900">Measured Results</h2>
          <ul className="space-y-3">
            {activeStudy.outcomes.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-4 border-t border-slate-200 space-y-1">
            <p className="text-base text-slate-800 italic">&ldquo;{activeStudy.quote}&rdquo;</p>
            <p className="text-xs font-medium text-slate-500">{activeStudy.quoteAuthor}</p>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-bold text-slate-900">
              Want a similar 30-day pilot at your outlet?
            </h3>
            <p className="text-sm text-slate-600">
              Try our interactive menu first or schedule a quick walkthrough.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('/contact')}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg whitespace-nowrap cursor-pointer"
          >
            Book a Call
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-12 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-medium text-blue-700">
          Pilot Programs &amp; Client Work
        </p>
        <h1 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold tracking-tight text-slate-900">
          Real outcomes from local restaurants and clinics
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Documented metrics from our early QR menu pilot partners and agency retainer clients.
        </p>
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
                <h2 className="text-base font-semibold text-slate-800">{study.client}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{study.problem}</p>
              </div>
            </div>

            <div className="px-6 pb-6 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setSelectedSlug(study.slug)}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
              >
                <span>Read full case study</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
