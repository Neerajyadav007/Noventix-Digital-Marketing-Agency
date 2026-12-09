import fs from 'node:fs/promises';
import path from 'node:path';
import {renderToString} from 'react-dom/server';
import App from '../src/App';
import {BLOG_POSTS, ROUTE_META, type RoutePath} from '../src/data/content';

const SITE_URL = 'https://noventix.netlify.app';

const routes: RoutePath[] = [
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
  ...BLOG_POSTS.map((post) => `/blog/${post.slug}` as RoutePath),
];

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function setMeta(html: string, selector: RegExp, value: string): string {
  return html.replace(selector, (_match, prefix: string) => `${prefix}${escapeHtml(value)}"`);
}

function applyRouteMeta(html: string, route: RoutePath): string {
  const meta = ROUTE_META[route];
  const canonical = `${SITE_URL}${route}`;

  let output = html
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(meta.title)}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, (_m, p: string) => `${p}${escapeHtml(meta.description)}"`)
    .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, (_m, p: string) => `${p}${canonical}"`)
    .replace(/(<link\s+rel="alternate"\s+hreflang="en"\s+href=")[^"]*(")/, (_m, p: string) => `${p}${canonical}"`)
    .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, (_m, p: string) => `${p}${escapeHtml(meta.title)}"`)
    .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, (_m, p: string) => `${p}${escapeHtml(meta.description)}"`)
    .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, (_m, p: string) => `${p}${canonical}"`)
    .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, (_m, p: string) => `${p}${escapeHtml(meta.title)}"`)
    .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, (_m, p: string) => `${p}${escapeHtml(meta.description)}"`);

  const ldMatch = output.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  if (ldMatch) {
    const data = JSON.parse(ldMatch[1]) as {'@graph': Array<Record<string, unknown>>};
    if (route !== '/') {
      data['@graph'] = data['@graph'].filter((entry) => entry['@type'] !== 'FAQPage');

      const parts = route.split('/').filter(Boolean);
      data['@graph'].push({
        '@type': 'BreadcrumbList',
        itemListElement: parts.map((part, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: part.replace(/-/g, ' '),
          item: `${SITE_URL}/${parts.slice(0, index + 1).join('/')}`,
        })),
      });
    }

    if (route.startsWith('/blog/')) {
      const slug = route.slice('/blog/'.length);
      const post = BLOG_POSTS.find((item) => item.slug === slug);
      if (post) {
        data['@graph'].push({
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          mainEntityOfPage: canonical,
          url: canonical,
          author: {'@type': 'Organization', name: 'Noventix'},
          publisher: {'@type': 'Organization', name: 'Noventix'},
        });
      }
    }

    const json = JSON.stringify(data).replace(/</g, '\\u003c');
    output = output.replace(ldMatch[0], `<script type="application/ld+json">${json}</script>`);
  }

  return output;
}

const distDir = path.resolve(process.cwd(), 'dist');
const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');

for (const route of routes) {
  const appHtml = renderToString(<App initialPath={route} />);
  const html = applyRouteMeta(
    template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`),
    route,
  );

  const target =
    route === '/'
      ? path.join(distDir, 'index.html')
      : path.join(distDir, route.slice(1), 'index.html');

  await fs.mkdir(path.dirname(target), {recursive: true});
  await fs.writeFile(target, html, 'utf8');
  console.log(`prerendered ${route}`);
}
