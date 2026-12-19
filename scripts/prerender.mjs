import fs from 'node:fs';
import path from 'node:path';
import { SOLUTIONS } from '../src/solutionsData.js';

const distDir = path.resolve('dist');
const templatePath = path.join(distDir, 'index.html');
const baseHtml = fs.readFileSync(templatePath, 'utf8');

const esc = (str) =>
  String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

for (const sol of SOLUTIONS) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: sol.hero.h1,
        description: sol.seo.description,
        url: sol.seo.canonical,
        provider: {
          '@type': 'ProfessionalService',
          name: 'gcodz — Gijo George P',
          url: 'https://www.gcodz.in/',
          email: 'gijo@gcodz.in',
          telephone: '+91 97782 30292'
        },
        areaServed: ['Kozhikode', 'Calicut', 'Kochi', 'Kerala', 'India']
      },
      {
        '@type': 'FAQPage',
        mainEntity: sol.faqs.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.gcodz.in/' },
          { '@type': 'ListItem', position: 2, name: 'Solutions', item: 'https://www.gcodz.in/services' },
          { '@type': 'ListItem', position: 3, name: sol.navLabel, item: sol.seo.canonical }
        ]
      }
    ]
  };

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(sol.seo.title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*">/,
      `<meta name="description" content="${esc(sol.seo.description)}">`
    )
    .replace(
      /<meta name="keywords" content="[^"]*">/,
      `<meta name="keywords" content="${esc(sol.seo.keywords)}">`
    )
    .replace(
      /<link rel="canonical" href="[^"]*">/,
      `<link rel="canonical" href="${esc(sol.seo.canonical)}">`
    )
    .replace(
      /<meta property="og:url" content="[^"]*">/,
      `<meta property="og:url" content="${esc(sol.seo.canonical)}">`
    )
    .replace(
      /<meta property="og:title" content="[^"]*">/,
      `<meta property="og:title" content="${esc(sol.seo.title)}">`
    )
    .replace(
      /<meta property="og:description" content="[^"]*">/,
      `<meta property="og:description" content="${esc(sol.seo.description)}">`
    )
    .replace(
      /<meta property="og:image" content="[^"]*">/,
      `<meta property="og:image" content="${esc(sol.seo.ogImage)}">`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*">/,
      `<meta name="twitter:title" content="${esc(sol.seo.title)}">`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*">/,
      `<meta name="twitter:description" content="${esc(sol.seo.description)}">`
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*">/,
      `<meta name="twitter:image" content="${esc(sol.seo.ogImage)}">`
    )
    .replace(
      /<script type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`
    );

  // Semantic static HTML fallback inside #root for non-JS crawlers (replaced on React mount)
  const staticBody = `
<div id="root">
  <main style="max-width:1100px;margin:0 auto;padding:48px 24px;font-family:system-ui,sans-serif;color:#eef0f6;background:#05060a">
    <p>${esc(sol.hero.eyebrow)}</p>
    <h1>${esc(sol.hero.h1)}</h1>
    <p>${esc(sol.hero.valueProp)}</p>
    <h2>Problems Solved</h2>
    <ul>${sol.problems.map((p) => `<li><strong>${esc(p.title)}:</strong> ${esc(p.desc)}</li>`).join('')}</ul>
    <h2>Core Modules</h2>
    ${sol.modules
      .map(
        (m) =>
          `<section><h3>${esc(m.label)}</h3><p>${esc(m.summary)}</p><ul>${m.bullets
            .map((b) => `<li>${esc(b)}</li>`)
            .join('')}</ul></section>`
      )
      .join('')}
    <h2>Frequently Asked Questions</h2>
    ${sol.faqs.map((f) => `<details open><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
    <nav aria-label="Solutions">${SOLUTIONS.map(
      (s) => `<a href="${esc(s.path)}" style="margin-right:16px">${esc(s.navLabel)}</a>`
    ).join('')}</nav>
  </main>
</div>`;

  html = html.replace('<div id="root"></div>', staticBody);

  const outDir = path.join(distDir, 'solutions', sol.slug);
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  console.log(`Pre-rendered: /solutions/${sol.slug}/index.html`);
}
