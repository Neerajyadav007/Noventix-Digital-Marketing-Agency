import {useEffect, useState} from 'react';
import {type RoutePath} from '../data/content';

interface ConsentBannerProps {
  onNavigate: (path: RoutePath) => void;
}

const CONSENT_KEY = 'noventix_analytics_consent_v1';

export default function ConsentBanner({onNavigate}: ConsentBannerProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(false);
    }
  }, []);

  if (!visible) return null;

  const saveChoice = (choice: 'accepted' | 'essential') => {
    try {
      window.localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignore storage failures in private browsing
    }
    setVisible(false);
  };

  return (
    <aside
      aria-label="Cookie and analytics notice"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-30 bg-white border border-slate-200 rounded-xl p-3.5 shadow-sm hidden md:block"
    >
      <p className="text-xs text-slate-600 leading-relaxed">
        We use basic analytics cookies to measure which pages help restaurant owners most. Read our{' '}
        <a
          href="/privacy"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('/privacy');
          }}
          className="text-blue-700 underline hover:text-blue-800"
        >
          Privacy Policy
        </a>
        .
      </p>
      <div className="mt-2.5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => saveChoice('accepted')}
          className="px-3 py-1.5 text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => saveChoice('essential')}
          className="px-3 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors cursor-pointer whitespace-nowrap"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
