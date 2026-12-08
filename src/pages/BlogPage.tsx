import {useEffect, useState} from 'react';
import {ArrowLeft, ArrowRight, Check, Share2} from 'lucide-react';
import {BLOG_POSTS, buildWhatsAppLink, type BlogPost, type RoutePath} from '../data/content';
import ImageWithFallback from '../components/ImageWithFallback';

interface BlogPageProps {
  onNavigate: (path: RoutePath) => void;
}

const CATEGORIES = [
  'All',
  ...Array.from(new Set(BLOG_POSTS.map((post) => post.category))),
];

export default function BlogPage({onNavigate}: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeSlug, setActiveSlug] = useState<string | null>(null);
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('article');
    if (slug && BLOG_POSTS.some((post) => post.slug === slug)) {
      setActiveSlug(slug);
    }
  }, []);

  const openArticle = (slug: string) => {
    window.history.pushState({}, '', `/blog?article=${slug}`);
    setActiveSlug(slug);
  };

  const closeArticle = () => {
    window.history.pushState({}, '', '/blog');
    setActiveSlug(null);
  };

  const activePost: BlogPost | undefined = BLOG_POSTS.find((p) => p.slug === activeSlug);

  const handleCopyShare = async (slug: string) => {
    const shareUrl = `${window.location.origin}/blog?article=${slug}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedSlug(slug);
      setTimeout(() => setCopiedSlug(null), 2000);
    } catch {
      setCopiedSlug(null);
    }
  };

  if (activePost) {
    return (
      <article className="max-w-3xl mx-auto px-4 sm:px-6 pt-10 md:pt-14 pb-12 space-y-8">
        <button
          type="button"
          onClick={closeArticle}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to all guides</span>
        </button>

        <header className="space-y-4">
          <p className="text-xs text-slate-500">
            {activePost.category} &middot; {activePost.publishedDate} &middot; {activePost.readTime}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 leading-tight">
            {activePost.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => handleCopyShare(activePost.slug)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg cursor-pointer"
            >
              {copiedSlug === activePost.slug ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Link copied</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Copy article link</span>
                </>
              )}
            </button>

            <a
              href={buildWhatsAppLink(`Check out this restaurant guide from Noventix: ${activePost.title}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-800 bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 rounded-lg"
            >
              <span>Share on WhatsApp</span>
            </a>
          </div>
        </header>

        <div className="aspect-[16/9] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
          <ImageWithFallback
            src={activePost.image}
            alt={activePost.imageAlt}
            fallbackLabel={activePost.title}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-8 text-base text-slate-700 leading-relaxed">
          {activePost.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-slate-900">{section.heading}</h2>
              {section.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </section>
          ))}
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-slate-900">
              Want help putting this into practice?
            </h3>
            <p className="text-sm text-slate-600">
              See our services or book a short call to talk through your business.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg whitespace-nowrap cursor-pointer"
            >
              See Services
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/contact')}
              className="px-4 py-2.5 text-sm font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 rounded-lg whitespace-nowrap cursor-pointer"
            >
              Book a Call
            </button>
          </div>
        </div>
      </article>
    );
  }

  const filteredPosts = BLOG_POSTS.filter(
    (post) => selectedCategory === 'All' || post.category === selectedCategory,
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-10 md:pt-16 pb-12 space-y-10">
      <div className="max-w-3xl space-y-3">
        <p className="text-sm font-medium text-blue-700">Noventix Journal</p>
        <h1 className="font-display text-[clamp(2rem,3.8vw,3.25rem)] font-bold tracking-tight text-slate-900">
          Practical guides for restaurant and local business owners
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          Practical guides on digital marketing, QR menus, websites, applications and automation.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 border border-slate-200 rounded-xl w-fit">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === cat
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredPosts.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-8 text-center space-y-2">
          <p className="text-sm font-semibold text-slate-900">
            New Local Marketing articles are being drafted this month.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className="text-sm font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            View all published guides
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <article
              key={post.slug}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="aspect-[4/3] bg-slate-100 border-b border-slate-200 overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.imageAlt}
                    fallbackLabel={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 space-y-2.5">
                  <p className="text-xs text-slate-500">
                    {post.category} &middot; {post.publishedDate} &middot; {post.readTime}
                  </p>
                  <h2 className="font-display text-lg font-bold text-slate-900 leading-snug">
                    {post.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                </div>
              </div>
              <div className="px-6 pb-6 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => openArticle(post.slug)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 cursor-pointer"
                >
                  <span>Read article</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
