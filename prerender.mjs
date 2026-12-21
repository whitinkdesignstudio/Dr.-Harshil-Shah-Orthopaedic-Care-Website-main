import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, 'dist');
const ssrDir = path.resolve(__dirname, 'dist-ssr');

const ROUTES = [
  '/',
  '/about',
  '/about/qualifications',
  '/about/hospitals',
  '/locations/curis-bodakdev',
  '/patients-from-outside-ahmedabad',
  '/second-opinion',
  '/treatments',
  '/knee-replacement',
  '/knee-replacement/total-knee-replacement',
  '/knee-replacement/robotic',
  '/knee-replacement/robotic-vs-conventional',
  '/knee-replacement/cost-factors',
  '/knee-replacement/recovery',
  '/hip-replacement',
  '/hip-replacement/total-hip-replacement',
  '/hip-replacement/recovery',
  '/avn-hip/treatment-options',
  '/sports-injury',
  '/sports-injury/acl-reconstruction',
  '/sports-injury/meniscus-tear',
  '/shoulder',
  '/shoulder/arthroscopy',
  '/shoulder/rotator-cuff-repair',
  '/conditions/knee-pain',
  '/treatments/avn-joint-preservation',
  '/patient-guides',
  '/surgical-videos',
  '/brochures',
  '/gallery',
  '/faq',
  '/appointment',
  '/appointment/thank-you',
  '/privacy',
  '/medical-disclaimer',
  '/editorial-policy',
  '/medical-review-policy',
  '/404'
];

/**
 * Strip default fallback SEO tags from index.html when Helmet provides route-specific ones
 * so crawlers and validators never see duplicate <title>, <meta name="description">, or <link rel="canonical">.
 */
function injectHeadAndRoot(template, appHtml, helmet) {
  let output = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

  if (!helmet) return output;

  const headParts = [
    helmet.title?.toString() || '',
    helmet.meta?.toString() || '',
    helmet.link?.toString() || '',
    helmet.script?.toString() || ''
  ]
    .filter(Boolean)
    .join('\n  ');

  if (headParts) {
    // Remove static fallback tags that Helmet already emits per route
    output = output
      .replace(/<title>[\s\S]*?<\/title>\s*/i, '')
      .replace(/<meta\s+name="description"[^>]*>\s*/i, '')
      .replace(/<meta\s+name="robots"[^>]*>\s*/i, '')
      .replace(/<meta\s+http-equiv="X-Robots-Tag"[^>]*>\s*/i, '')
      .replace(/<meta\s+name="publisher"[^>]*>\s*/i, '')
      .replace(/<link\s+rel="publisher"[^>]*>\s*/i, '')
      .replace(/<link\s+rel="canonical"[^>]*>\s*/i, '')
      .replace(/<meta\s+property="og:[^"]*"[^>]*>\s*/gi, '')
      .replace(/<meta\s+name="twitter:[^"]*"[^>]*>\s*/gi, '');

    output = output.replace('</head>', `  ${headParts}\n</head>`);
  }

  return output;
}

async function prerender() {
  const templatePath = path.join(distDir, 'index.html');
  if (!fs.existsSync(templatePath)) {
    throw new Error(`Missing built template at ${templatePath}. Run "vite build" first.`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');

  // Support both default Vite SSR output (dist-ssr/entry-server.js) and hashed asset output (dist-ssr/assets/entry-server-*.js)
  let entryFile = path.join(ssrDir, 'entry-server.js');
  if (!fs.existsSync(entryFile)) {
    const assetsDir = path.join(ssrDir, 'assets');
    const match = fs.existsSync(assetsDir)
      ? fs.readdirSync(assetsDir).find((f) => /^entry-server.*\.js$/.test(f))
      : null;
    if (!match) {
      throw new Error(`Could not find entry-server bundle in ${ssrDir}`);
    }
    entryFile = path.join(assetsDir, match);
  }

  const serverEntryPath = pathToFileURL(entryFile).href;
  const { render } = await import(serverEntryPath);

  for (const route of ROUTES) {
    const { html, helmet } = render(route);
    const fullHtml = injectHeadAndRoot(template, html, helmet);

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : route === '/404'
          ? path.join(distDir, '404.html')
          : path.join(distDir, route.replace(/^\//, ''), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, fullHtml, 'utf-8');
    console.log(`Prerendered: ${route} -> ${path.relative(__dirname, outPath)}`);
  }

  // Clean up temporary SSR bundle
  fs.rmSync(ssrDir, { recursive: true, force: true });
  console.log(`\nSuccessfully prerendered ${ROUTES.length} routes.`);
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
