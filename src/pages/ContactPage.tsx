import {useState, type FormEvent} from 'react';
import {ArrowRight, Calendar, Loader2, Mail, MapPin, MessageCircle} from 'lucide-react';
import {BRAND, buildWhatsAppLink} from '../data/content';
import LeadForm from '../components/LeadForm';

const TIME_SLOTS = [
  '11:00 AM IST',
  '12:30 PM IST',
  '03:00 PM IST',
  '04:30 PM IST',
  '06:00 PM IST',
];

const TOPICS = [
  'Web development',
  'Application development',
  'Automation',
  'Digital marketing',
  'QR Menu (for restaurants)',
];

export default function ContactPage() {
  const todayIso = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString().split('T')[0];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [topic, setTopic] = useState(TOPICS[0]);
  const [consentAccepted, setConsentAccepted] = useState(true);
  const [website, setWebsite] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [bookedId, setBookedId] = useState('');

  const handleBookCall = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const digits = phone.replace(/\D/g, '');
    if (name.trim().length < 2 || digits.length < 10 || businessName.trim().length < 2) {
      setErrorMsg('Please enter your name, 10-digit phone number, and business name.');
      return;
    }
    if (!consentAccepted) {
      setErrorMsg('Please accept phone contact consent before booking.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
          name,
          phone,
          businessName,
          date,
          timeSlot,
          topic,
          consentAccepted,
          website,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        booking?: {id: string};
        error?: string;
      };
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || 'Could not confirm slot. Please try WhatsApp.');
      } else {
        setBookedId(data.booking?.id || 'CAL-BOOKED');
      }
    } catch {
      setErrorMsg('Network issue while booking. Please reach us directly on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-12 space-y-12">
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-medium text-blue-700">Contact &amp; Discovery Call</p>
        <h1 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold tracking-tight text-slate-900">
          Talk to Noventix about your restaurant or local business
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Send a quick message, book a 15-minute call in IST, or chat directly on WhatsApp.
        </p>
      </div>

      {/* Direct Channels Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <a
          href={buildWhatsAppLink('Hi Noventix, I am on your Contact page and would like to speak with your team.')}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-white border border-slate-200 hover:border-emerald-400 rounded-xl p-5 flex items-start gap-3.5 transition-colors"
        >
          <MessageCircle className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-slate-900">WhatsApp (Fastest)</p>
            <p className="text-sm text-emerald-700 font-medium mt-0.5">{BRAND.whatsappDisplay}</p>
            <p className="text-xs text-slate-500 mt-1">Replies within 30 mins (10 AM – 8 PM IST)</p>
          </div>
        </a>

        <a
          href={`mailto:${BRAND.email}`}
          className="bg-white border border-slate-200 hover:border-blue-400 rounded-xl p-5 flex items-start gap-3.5 transition-colors overflow-hidden min-w-0"
        >
          <Mail className="w-5 h-5 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="min-w-0">
            <p className="text-sm font-bold text-slate-900">Email</p>
            <p className="text-sm text-blue-700 font-medium mt-0.5 break-all">{BRAND.email}</p>
            <p className="text-xs text-slate-500 mt-1">Send menus, briefs, or partnership notes</p>
          </div>
        </a>

        <div className="bg-white border border-slate-200 rounded-xl p-5 flex items-start gap-3.5">
          <MapPin className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-slate-900">Service Area</p>
            <p className="text-sm text-slate-700 mt-0.5">{BRAND.city}</p>
            <p className="text-xs text-slate-500 mt-1">{BRAND.serviceArea}</p>
          </div>
        </div>
      </div>

      {/* Form + Call Scheduler */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-6">
          <LeadForm
            sourcePage="/contact"
            heading="Send an inquiry"
            subheading="Tell us about your outlet or business and we will respond on WhatsApp or phone."
            submitLabel="Submit Inquiry"
          />
        </div>

        <div className="lg:col-span-6">
          {bookedId ? (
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
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Discovery Call Confirmed
                  </h2>
                  <p className="text-sm text-slate-600">
                    Booking ID <span className="font-mono font-semibold text-slate-900">{bookedId}</span> &middot;{' '}
                    <span className="font-medium text-slate-900">{date}</span> at{' '}
                    <span className="font-medium text-slate-900">{timeSlot}</span>.
                  </p>
                  <p className="text-xs text-slate-500 pt-1">
                    We will call or WhatsApp you on {phone} at your chosen time.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setBookedId('')}
                className="px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                Book another slot
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleBookCall}
              noValidate
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5"
            >
              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-blue-700 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <h2 className="font-display text-xl font-bold text-slate-900">
                    Book a 15-minute discovery call
                  </h2>
                  <p className="text-sm text-slate-600">
                    Pick a convenient IST slot for a quick screen-share demo or marketing review.
                  </p>
                </div>
              </div>

              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              {errorMsg && (
                <div role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="book-date" className="block text-sm font-medium text-slate-800">
                    Preferred Date *
                  </label>
                  <input
                    id="book-date"
                    type="date"
                    min={todayIso}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="book-topic" className="block text-sm font-medium text-slate-800">
                    Call Topic *
                  </label>
                  <select
                    id="book-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900"
                  >
                    {TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-sm font-medium text-slate-800">Select Time Slot (IST) *</span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setTimeSlot(slot)}
                      className={`py-2 px-2.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                        timeSlot === slot
                          ? 'bg-blue-700 text-white border-blue-700'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="book-name" className="block text-sm font-medium text-slate-800">
                    Your Name *
                  </label>
                  <input
                    id="book-name"
                    type="text"
                    placeholder="e.g. Meera Deshmukh"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                </div>
                <div className="space-y-1.5">
                  <label htmlFor="book-phone" className="block text-sm font-medium text-slate-800">
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="book-phone"
                    type="tel"
                    placeholder="+91 96256 07864"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="book-biz" className="block text-sm font-medium text-slate-800">
                  Business Name *
                </label>
                <input
                  id="book-biz"
                  type="text"
                  placeholder="e.g. Your restaurant name"
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={consentAccepted}
                  onChange={(e) => setConsentAccepted(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-700"
                />
                <span>
                  I consent to Noventix calling or messaging me on this number regarding my scheduled call (DPDP Act notice).
                </span>
              </label>

              <button
                type="submit"
                disabled={submitting}
                className="group nvx-cta-btn w-full py-3 px-5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 disabled:bg-slate-400 rounded-lg cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Confirming Slot...</span>
                  </>
                ) : (
                  <>
                    <span>Confirm Discovery Call</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
