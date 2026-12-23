import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const dist = join(root, 'dist');
const origin = 'https://coastred.github.io';
const base = '/DevicePollerWeb';
const errors = [];

const expectedRoutes = [
  { file: 'index.html', path: '/', lang: 'zh-CN', faq: true, breadcrumb: false },
  { file: 'en/index.html', path: '/en/', lang: 'en', faq: true, breadcrumb: false },
  { file: 'download/index.html', path: '/download/', lang: 'zh-CN', faq: false, breadcrumb: false },
  { file: 'en/download/index.html', path: '/en/download/', lang: 'en', faq: false, breadcrumb: false },
  { file: 'modbus-debugging/index.html', path: '/modbus-debugging/', lang: 'zh-CN', faq: true, breadcrumb: true },
  { file: 'en/modbus-debugging/index.html', path: '/en/modbus-debugging/', lang: 'en', faq: true, breadcrumb: true },
  { file: 'plc-simulator/index.html', path: '/plc-simulator/', lang: 'zh-CN', faq: true, breadcrumb: true },
  { file: 'en/plc-simulator/index.html', path: '/en/plc-simulator/', lang: 'en', faq: true, breadcrumb: true },
  { file: 'serial-debugging/index.html', path: '/serial-debugging/', lang: 'zh-CN', faq: true, breadcrumb: true },
  { file: 'en/serial-debugging/index.html', path: '/en/serial-debugging/', lang: 'en', faq: true, breadcrumb: true },
  { file: 'socket-debugging/index.html', path: '/socket-debugging/', lang: 'zh-CN', faq: true, breadcrumb: true },
  { file: 'en/socket-debugging/index.html', path: '/en/socket-debugging/', lang: 'en', faq: true, breadcrumb: true },
];

const fail = (message) => errors.push(message);
const decode = (value = '') => value
  .replace(/&#38;|&amp;/g, '&')
  .replace(/&quot;/g, '"')
  .replace(/&#39;|&#x27;/g, "'")
  .replace(/&lt;/g, '<')
  .replace(/&gt;/g, '>');
const attr = (tag, name) => {
  const match = tag.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`));
  return match ? decode(match[1]) : '';
};
const tags = (html, name) => [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, 'gi'))].map((match) => match[0]);
const findTag = (html, name, key, value) => tags(html, name).find((tag) => attr(tag, key) === value);
const absoluteUrl = (path) => `${origin}${base}${path}`;

if (!existsSync(dist)) {
  console.error('SEO check failed: dist/ does not exist. Run npm run build first.');
  process.exit(1);
}

const titles = new Map();
const descriptions = new Map();
for (const route of expectedRoutes) {
  const file = join(dist, route.file);
  if (!existsSync(file)) {
    fail(`Missing generated page: ${route.file}`);
    continue;
  }

  const html = readFileSync(file, 'utf8');
  const expectedUrl = absoluteUrl(route.path);
  const htmlLang = attr(html.match(/<html\b[^>]*>/i)?.[0] ?? '', 'lang');
  if (htmlLang !== route.lang) fail(`${route.file}: html lang is ${htmlLang || '(missing)'}, expected ${route.lang}`);

  const titleMatch = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = decode(titleMatch?.[1] ?? '').trim();
  if (!title) fail(`${route.file}: missing title`);
  if (titles.has(title)) fail(`${route.file}: duplicate title with ${titles.get(title)}`);
  titles.set(title, route.file);

  const description = attr(findTag(html, 'meta', 'name', 'description') ?? '', 'content').trim();
  if (!description) fail(`${route.file}: missing meta description`);
  if (descriptions.has(description)) fail(`${route.file}: duplicate description with ${descriptions.get(description)}`);
  descriptions.set(description, route.file);

  const robots = attr(findTag(html, 'meta', 'name', 'robots') ?? '', 'content');
  if (!robots.includes('index,follow') || !robots.includes('max-image-preview:large')) {
    fail(`${route.file}: robots meta is not indexable with large image previews`);
  }

  const canonical = attr(findTag(html, 'link', 'rel', 'canonical') ?? '', 'href');
  if (canonical !== expectedUrl) fail(`${route.file}: canonical ${canonical || '(missing)'} != ${expectedUrl}`);

  const alternateLinks = tags(html, 'link')
    .filter((tag) => attr(tag, 'rel') === 'alternate' && attr(tag, 'hreflang'))
    .map((tag) => `${attr(tag, 'hreflang')}=${attr(tag, 'href')}`);
  for (const lang of ['zh-CN', 'en', 'x-default']) {
    const found = alternateLinks.some((entry) => entry.startsWith(`${lang}=${origin}${base}/`));
    if (!found) fail(`${route.file}: missing ${lang} alternate link`);
  }

  const ogLocale = attr(findTag(html, 'meta', 'property', 'og:locale') ?? '', 'content');
  if (ogLocale !== (route.lang === 'zh-CN' ? 'zh_CN' : 'en_US')) fail(`${route.file}: invalid og:locale ${ogLocale}`);
  const ogUrl = attr(findTag(html, 'meta', 'property', 'og:url') ?? '', 'content');
  if (ogUrl !== expectedUrl) fail(`${route.file}: og:url ${ogUrl || '(missing)'} != ${expectedUrl}`);
  const ogImage = attr(findTag(html, 'meta', 'property', 'og:image') ?? '', 'content');
  if (!ogImage.startsWith(`${origin}${base}/og/`) || !ogImage.endsWith('.png')) fail(`${route.file}: invalid og:image ${ogImage}`);
  if (attr(findTag(html, 'meta', 'property', 'og:image:width') ?? '', 'content') !== '1200') fail(`${route.file}: og:image width is not 1200`);
  if (attr(findTag(html, 'meta', 'property', 'og:image:height') ?? '', 'content') !== '630') fail(`${route.file}: og:image height is not 630`);

  const h1Count = (html.match(/<h1\b/gi) ?? []).length;
  if (h1Count !== 1) fail(`${route.file}: expected one h1, found ${h1Count}`);

  const jsonLdBlocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];
  if (jsonLdBlocks.length !== 1) {
    fail(`${route.file}: expected one JSON-LD block, found ${jsonLdBlocks.length}`);
  } else {
    try {
      const data = JSON.parse(jsonLdBlocks[0][1]);
      const graph = data['@graph'];
      const types = new Set(graph.map((node) => node['@type']));
      for (const required of ['WebSite', 'SoftwareApplication', 'WebPage']) {
        if (!types.has(required)) fail(`${route.file}: JSON-LD missing ${required}`);
      }
      if (route.faq && !types.has('FAQPage')) fail(`${route.file}: JSON-LD missing FAQPage`);
      if (route.breadcrumb && !types.has('BreadcrumbList')) fail(`${route.file}: JSON-LD missing BreadcrumbList`);
      if (/aggregateRating|"review"/.test(jsonLdBlocks[0][1])) fail(`${route.file}: JSON-LD contains unsupported rating/review data`);
    } catch (error) {
      fail(`${route.file}: JSON-LD did not parse: ${error.message}`);
    }
  }

  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const target = decode(match[1]);
    if (!target.startsWith('/')) continue;
    if (!target.startsWith(`${base}/`)) {
      fail(`${route.file}: unprefixed local path ${target}`);
      continue;
    }
    const local = target.slice(base.length).split(/[?#]/)[0];
    const targetFile = local === '' || local.endsWith('/')
      ? join(dist, local, 'index.html')
      : join(dist, local);
    if (!existsSync(targetFile)) fail(`${route.file}: broken local target ${target}`);
  }
}

const notFoundFile = join(dist, '404.html');
if (!existsSync(notFoundFile)) {
  fail('Missing generated 404.html');
} else {
  const html = readFileSync(notFoundFile, 'utf8');
  if (!attr(findTag(html, 'meta', 'name', 'robots') ?? '', 'content').includes('noindex')) fail('404.html: missing noindex robots meta');
  if (findTag(html, 'link', 'rel', 'canonical')) fail('404.html: must not declare a canonical URL');
  if (tags(html, 'link').some((tag) => attr(tag, 'rel') === 'alternate' && attr(tag, 'hreflang'))) fail('404.html: must not declare alternate language links');
  if (/application\/ld\+json/.test(html)) fail('404.html: must not emit JSON-LD');
}

const sitemapFile = join(dist, 'sitemap.xml');
if (!existsSync(sitemapFile)) {
  fail('Missing generated sitemap.xml');
} else {
  const sitemap = readFileSync(sitemapFile, 'utf8');
  const locs = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
  const expectedLocs = new Set(expectedRoutes.map((route) => absoluteUrl(route.path)));
  if (locs.length !== expectedLocs.size) fail(`sitemap.xml: expected ${expectedLocs.size} URLs, found ${locs.length}`);
  for (const loc of expectedLocs) {
    if (!locs.includes(loc)) fail(`sitemap.xml: missing ${loc}`);
  }
  const urlBlocks = [...sitemap.matchAll(/<url>([\s\S]*?)<\/url>/g)].map((match) => match[1]);
  for (const block of urlBlocks) {
    const alternateCount = (block.match(/<xhtml:link\b/g) ?? []).length;
    if (alternateCount !== 3) fail(`sitemap.xml: expected 3 language alternates in ${block.match(/<loc>(.*?)<\/loc>/)?.[1]}`);
    if (!/<lastmod>2026-12-23<\/lastmod>/.test(block)) fail('sitemap.xml: missing valid lastmod');
  }
}

const robotsFile = join(dist, 'robots.txt');
if (!existsSync(robotsFile)) {
  fail('Missing robots.txt');
} else if (!readFileSync(robotsFile, 'utf8').includes(`Sitemap: ${origin}${base}/sitemap.xml`)) {
  fail('robots.txt: sitemap URL is incorrect');
}

for (const locale of ['zh', 'en']) {
  const png = readFileSync(join(dist, 'og', `${locale}.png`));
  const width = png.readUInt32BE(16);
  const height = png.readUInt32BE(20);
  if (width !== 1200 || height !== 630) fail(`og/${locale}.png: expected 1200x630, found ${width}x${height}`);
}

if (errors.length > 0) {
  console.error(`SEO check failed with ${errors.length} issue(s):`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`SEO check passed: ${expectedRoutes.length} indexable pages, bilingual hreflang, structured data, sitemap and local links.`);
