import {useEffect, useState} from 'react';
import {BLOG_POSTS, ROUTE_META, type RoutePath} from './data/content';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import NoventixChatbot from './components/NoventixChatbot';
import ConsentBanner from './components/ConsentBanner';
import HomePage from './pages/HomePage';
import QrMenuPage from './pages/QrMenuPage';
import LiveDemoPage from './pages/LiveDemoPage';
import PricingPage from './pages/PricingPage';
import ServicesPage from './pages/ServicesPage';
import CaseStudiesPage from './pages/CaseStudiesPage';
import BlogPage from './pages/BlogPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LegalPages from './pages/LegalPages';

const VALID_PATHS = new Set<RoutePath>([
  '/',
  '/qr-menu',
  '/demo',
  '/pricing',
  '/services',
  '/case-studies',
  '/blog',
  '/about',
  '/contact',
  '/privacy',
  '/terms',
  '/refund-policy',
]);

function normalizePath(pathname: string): RoutePath {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned.startsWith('/blog/')) {
    const slug = cleaned.slice('/blog/'.length);
    return BLOG_POSTS.some((post) => post.slug === slug) ? (cleaned as RoutePath) : '/blog';
  }
  return VALID_PATHS.has(cleaned as RoutePath) ? (cleaned as RoutePath) : '/';
}

export default function App({ initialPath }: { initialPath?: RoutePath } = {}) {
  const [currentPath, setCurrentPath] = useState<RoutePath>(() =>
    initialPath ??
    (typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/'),
  );

  const navigate = (path: RoutePath) => {
    if (path !== currentPath) {
      window.history.pushState({}, '', path);
      setCurrentPath(path);
    }
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const meta = ROUTE_META[currentPath] ?? ROUTE_META['/'];
    document.title = meta.title;

    const canonicalUrl = `https://noventix.netlify.app${currentPath === '/' ? '/' : currentPath}`;
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    if (canonicalLink) {
      canonicalLink.setAttribute('href', canonicalUrl);
    }

    const metaUpdates: Array<[string, string]> = [
      ['meta[name="description"]', meta.description],
      ['meta[property="og:title"]', meta.title],
      ['meta[property="og:description"]', meta.description],
      ['meta[property="og:url"]', canonicalUrl],
      ['meta[name="twitter:title"]', meta.title],
      ['meta[name="twitter:description"]', meta.description],
    ];

    for (const [selector, value] of metaUpdates) {
      const el = document.querySelector(selector);
      if (el) {
        el.setAttribute('content', value);
      }
    }
  }, [currentPath]);

  const renderPage = () => {
    switch (currentPath) {
      case '/':
        return <HomePage onNavigate={navigate} />;
      case '/qr-menu':
        return <QrMenuPage onNavigate={navigate} />;
      case '/demo':
        return <LiveDemoPage />;
      case '/pricing':
        return <PricingPage onNavigate={navigate} />;
      case '/services':
        return <ServicesPage onNavigate={navigate} />;
      case '/case-studies':
        return <CaseStudiesPage onNavigate={navigate} />;
      case '/blog':
        return <BlogPage onNavigate={navigate} />;
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage />;
      case '/privacy':
        return <LegalPages page="privacy" />;
      case '/terms':
        return <LegalPages page="terms" />;
      case '/refund-policy':
        return <LegalPages page="refund" />;
      default:
        if (currentPath.startsWith('/blog/')) {
          return (
            <BlogPage
              onNavigate={navigate}
              initialSlug={currentPath.slice('/blog/'.length)}
            />
          );
        }
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2">
        <NoventixChatbot currentPath={currentPath} onNavigate={navigate} />
        <WhatsAppFloat currentPath={currentPath} />
      </div>
      <ConsentBanner onNavigate={navigate} />
    </div>
  );
}
