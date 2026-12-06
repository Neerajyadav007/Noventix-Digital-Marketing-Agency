import {useState, type FormEvent} from 'react';
import {AlertCircle, ArrowRight, Loader2} from 'lucide-react';
import {buildWhatsAppLink} from '../data/content';

interface LeadFormProps {
  sourcePage: string;
  defaultNeed?: string;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
}

const NEED_OPTIONS = [
  'QR Menu & Google Reviews (30-Day Pilot)',
  'QR Menu + Table Ordering (Pro)',
  'Google Business Profile & Local SEO',
  'Social Media & Reels Production',
  'Meta / Google Performance Ads',
  'Business Website Redesign',
];

export default function LeadForm({
  sourcePage,
  defaultNeed = 'QR Menu & Google Reviews (30-Day Pilot)',
  heading = 'Request a Setup or Quote',
  subheading = 'Share your details and our team will reach out on WhatsApp within 2 business hours.',
  submitLabel = 'Send Inquiry',
}: LeadFormProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [city, setCity] = useState('');
  const [need, setNeed] = useState(defaultNeed);
  const [notes, setNotes] = useState('');
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [website, setWebsite] = useState(''); // Honeypot anti-spam field

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedLeadId, setSubmittedLeadId] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (digits.length < 10 || digits.length > 13) {
      setErrorMsg('Please enter a valid 10-digit WhatsApp or mobile number.');
      return;
    }
    if (businessName.trim().length < 2) {
      setErrorMsg('Please enter your restaurant or business name.');
      return;
    }
    if (!consentAccepted) {
      setErrorMsg('Please confirm permission to contact you on phone/WhatsApp.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name,
          phone,
          businessName,
          city,
          need,
          notes,
          sourcePage,
          consentAccepted,
          website,
        }),
      });
      const data = (await response.json()) as {ok?: boolean; leadId?: string; error?: string};
      if (!response.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not submit form. Please try WhatsApp below.');
      } else {
        setSubmittedLeadId(data.leadId || 'NVX-INQUIRY');
      }
    } catch {
      setErrorMsg('Network issue while sending. You can message us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedLeadId) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="nvx-pop-in bg-white border border-emerald-200 rounded-xl p-6 sm:p-8 space-y-4"
      >
        <div className="flex items-start gap-3.5">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-7 h-7 text-emerald-700 shrink-0 mt-0.5"
            aria-hidden="true"
          >
            <circle
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="2"
              className="nvx-check-circle"
            />
            <path
              d="M7.5 12.5L10.5 15.5L16.5 9"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="nvx-check-tick"
            />
          </svg>
          <div className="space-y-1">
            <h3 className="font-display text-xl font-bold text-slate-900">Inquiry Received</h3>
            <p className="text-sm text-slate-600">
              Reference <span className="font-mono font-medium text-slate-900">{submittedLeadId}</span>. We have saved your request for{' '}
              <span className="font-medium text-slate-900">{businessName}</span> and will reach out on{' '}
              <span className="font-medium text-slate-900">{phone}</span>.
            </p>
          </div>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <a
            href={buildWhatsAppLink(
              `Hi Noventix, I just submitted inquiry ${submittedLeadId} for ${businessName} (${need}).`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="nvx-cta-btn inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg whitespace-nowrap"
          >
            Message Us on WhatsApp Now
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmittedLeadId('');
              setName('');
              setPhone('');
              setBusinessName('');
              setNotes('');
            }}
            className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1.5">
        <h3 className="font-display text-xl font-bold text-slate-900">{heading}</h3>
        <p className="text-sm text-slate-600">{subheading}</p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${sourcePage}`}>Website</label>
        <input
          id={`website-${sourcePage}`}
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-lg bg-red-50 border border-red-200 text-sm text-red-800"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor={`lead-name-${sourcePage}`} className="block text-sm font-medium text-slate-800">
            Your Name *
          </label>
          <input
            id={`lead-name-${sourcePage}`}
            type="text"
            required
            placeholder="e.g. Rohan Verma"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`lead-phone-${sourcePage}`} className="block text-sm font-medium text-slate-800">
            WhatsApp / Phone Number *
          </label>
          <input
            id={`lead-phone-${sourcePage}`}
            type="tel"
            required
            placeholder="+91 98260 00000"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor={`lead-biz-${sourcePage}`} className="block text-sm font-medium text-slate-800">
            Restaurant or Business Name *
          </label>
          <input
            id={`lead-biz-${sourcePage}`}
            type="text"
            required
            placeholder="e.g. Chai & Spice Bistro"
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`lead-city-${sourcePage}`} className="block text-sm font-medium text-slate-800">
            City
          </label>
          <input
            id={`lead-city-${sourcePage}`}
            type="text"
            placeholder="e.g. Jaipur, Udaipur, Jodhpur"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`lead-need-${sourcePage}`} className="block text-sm font-medium text-slate-800">
          What do you need? *
        </label>
        <select
          id={`lead-need-${sourcePage}`}
          value={need}
          onChange={(e) => setNeed(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
        >
          {NEED_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label htmlFor={`lead-notes-${sourcePage}`} className="block text-sm font-medium text-slate-800">
          Number of tables or quick note (optional)
        </label>
        <textarea
          id={`lead-notes-${sourcePage}`}
          rows={2}
          placeholder="e.g. 16 tables, looking to start next week"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-700 focus:border-blue-700"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          checked={consentAccepted}
          onChange={(e) => setConsentAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700 focus:ring-blue-700"
        />
        <span>
          I agree to Noventix contacting me via phone or WhatsApp regarding this inquiry, as described in the Privacy Policy (DPDP Act notice).
        </span>
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="group nvx-cta-btn w-full py-3 px-5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 disabled:bg-blue-400 rounded-lg cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2"
      >
        {submitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Sending Inquiry...</span>
          </>
        ) : (
          <>
            <span>{submitLabel}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
