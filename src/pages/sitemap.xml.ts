import type { APIRoute } from 'astro';
import { absoluteRouteUrl, allRoutes, getRoute, locales } from '../config/routes';

export const GET: APIRoute = () => {
  const entries = allRoutes.map((route) => {
    const alternates = locales.map((locale) => {
      const alternate = getRoute(route.key, locale);
      return `    <xhtml:link rel="alternate" hreflang="${alternate.htmlLang}" href="${absoluteRouteUrl(alternate)}" />`;
    });
    alternates.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${absoluteRouteUrl(getRoute(route.key, 'zh'))}" />`);

    return [
      '  <url>',
      `    <loc>${absoluteRouteUrl(route)}</loc>`,
      `    <lastmod>${route.updatedAt}</lastmod>`,
      ...alternates,
      '  </url>',
    ].join('\n');
  });

  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    entries.join('\n'),
    '</urlset>',
    '',
  ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
