import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = path.resolve('dist');
const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const { render, allRoutes } = await import(pathToFileURL(path.resolve('dist-ssr/entry-server.js')).href);

const SITE = 'https://www.xcel.team';
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const meta = (attr, key, val) => `<meta ${attr}="${key}" content="${esc(val)}" />`;

let count = 0;
for (const url of allRoutes()) {
    const { html, seo } = render(url);
    let out = template.replace('<div id="root"></div>', `<div id="root">${html}</div>`);
    if (seo) {
        const pageUrl = `${SITE}${seo.path}`;
        out = out
            .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(seo.title)}</title>`)
            .replace(/<meta name="description"[^>]*>\s*/, '')
            .replace(/<meta property="og:(title|description|url|image|type|site_name)"[^>]*>\s*/g, '')
            .replace(/<meta name="twitter:card"[^>]*>\s*/, '');
        const tags = [
            meta('name', 'description', seo.description),
            meta('name', 'robots', seo.noindex ? 'noindex, nofollow' : 'index, follow'),
            meta('property', 'og:type', 'website'),
            meta('property', 'og:site_name', 'Company Xceleration'),
            meta('property', 'og:title', seo.title),
            meta('property', 'og:description', seo.description),
            meta('property', 'og:url', pageUrl),
            meta('property', 'og:image', seo.image),
            meta('name', 'twitter:card', 'summary_large_image'),
            meta('name', 'twitter:title', seo.title),
            meta('name', 'twitter:description', seo.description),
            meta('name', 'twitter:image', seo.image),
            `<link rel="canonical" href="${pageUrl}" />`,
            seo.jsonLd ? `<script type="application/ld+json" data-seo="page">${seo.jsonLd.replace(/</g, '\\u003c')}</script>` : '',
        ].join('\n    ');
        out = out.replace('</head>', `    ${tags}\n  </head>`);
    }
    const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, `${url}.html`);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, out);
    count++;
}
console.log(`Prerendered ${count} pages`);
