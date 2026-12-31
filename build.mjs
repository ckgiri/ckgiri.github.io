// Writes index.html, sitemap.xml and robots.txt from the lists below. Run: node build.mjs
import { writeFileSync } from 'node:fs';

const SITE = 'https://ckgiri.github.io/';
const UPDATED = '2027-01-01'; // Change this when the hub page changes.

// [folder on this site, what it does]
const demos = {
  'Photos and files': [
    ['cutout.js', 'Remove the background of a photo'],
    ['resizephoto.js', 'Resize and compress a photo'],
    ['toimage', 'Convert SVG or canvas to PNG, JPEG or WebP'],
    ['sheetr', 'Create and read Excel .xlsx files'],
    ['grabfile', 'Save text, CSV, images and other files from a web page'],
    ['printpage.js', 'Print one part of a web page'],
  ],
  'Text, email and forms': [
    ['notags', 'Turn HTML into plain text'],
    ['minread', 'Calculate the reading time of an article'],
    ['similr', 'Fuzzy search and compare text'],
    ['highlighttext.js', 'Highlight search words on a page'],
    ['mailsure', 'Check email addresses for typos and disposable domains'],
    ['realemail', 'Fix email typos such as gmial.com'],
    ['autosaver.js', 'Save and restore form drafts'],
    ['masklet', 'Input masks for Aadhaar, PAN, phone and card numbers'],
    ['humanr', 'Format bytes, durations and dates for people'],
  ],
  'Website interface': [
    ['hoverhint', 'Accessible tooltips'],
    ['loadingbar.js', 'Loading bar at the top of the page'],
    ['splitter.js', 'Resizable split panes'],
    ['swipeable.js', 'Swipe gestures for touch, pen and mouse'],
    ['scrolllock.js', 'Lock page scroll behind a popup'],
    ['gofullscreen.js', 'Full screen for any element, also on iPhone'],
    ['doodlemark', 'Hand-drawn circles, underlines and arrows'],
    ['norightclick', 'Disable right-click and copying'],
    ['noinspect', 'Disable F12 and view source'],
  ],
  'Privacy, AI and search': [
    ['AI-Knows-My-Password', 'Find passwords saved by AI coding tools'],
    ['delete-my-data-india', 'Ask Indian companies to delete your data'],
    ['awesome-dpdp', 'DPDP Act overview, FAQ and 102 searchable links'],
    ['consentbar', "Consent banner for India's DPDP Act and GDPR"],
    ['Awesome-GEO', 'Generative Engine Optimization guide: get cited by ChatGPT and Google AI'],
    ['known-ai-bots', 'List of AI crawlers and how to block them'],
    ['aidisclose', 'Label AI-generated content and check images'],
    ['socialcard', 'Create share images for a static site'],
    ['cto-resources', 'Articles, books and templates for CTOs'],
  ],
  'Health': [
    ['HumanEngineOptimization', 'Simple health habits with real evidence'],
  ],
};

// [GitHub repository, what it covers]
const guides = {
  'Everyday life': [
    ['scams-explained', '100 common scams and how to spot them'],
    ['cancel-any-subscription', 'How to cancel 103 subscriptions'],
    ['turn-off-ai-training', 'Stop AI from training on your data'],
    ['account-lockout', 'Locked out of Google, Apple or Facebook'],
    ['will-ai-take-my-job', 'Will AI take my job? 50 jobs with real numbers'],
    ['AI-For-Kids', 'Explain AI to children with 20 paper games'],
    ['WindowsWithoutAI', 'Turn off Copilot and Recall in Windows 11'],
    ['dark-patterns', 'Dark patterns: 16 tricks that websites play'],
  ],
  'India: data protection and work': [
    ['what-is-dpdp', 'What is DPDP? Your rights in plain English'],
    ['dpdp-checklist', 'DPDP checklist for small businesses'],
    ['dpdp-for-ecommerce', 'DPDP for online stores'],
    ['dpdp-developer-guide', 'DPDP for developers'],
    ['breach72', 'How to report a data breach in India'],
    ['labour-laws-india', 'Salary, notice, PF and leave rights in India'],
  ],
  'Shopify and Magento': [
    ['shopify-launch-checklist', 'Shopify launch checklist'],
    ['shopify-seo-checklist', 'Shopify SEO checklist'],
    ['shopify-speed-checklist', 'Shopify speed checklist'],
    ['shopify-comparisons', 'Shopify compared with other platforms'],
    ['magento-to-shopify', 'Move from Magento 2 to Shopify'],
    ['magento2-performance-checklist', 'Magento 2 performance checklist'],
    ['magento2-seo-checklist', 'Magento 2 SEO checklist'],
    ['magento2-security-checklist', 'Magento 2 security checklist'],
  ],
  'Building software and teams': [
    ['how-to-save-ai-tokens', '59 ways to save AI tokens'],
    ['ai-agent-disasters', '40 AI agent disasters, with sources'],
    ['aws-devops-zero-to-hero', 'Learn AWS and DevOps in 30 days'],
    ['cloud-mastery', 'Learn cloud engineering in 90 days'],
    ['developer-to-cto', 'How to go from developer to CTO'],
    ['cto-roadmap', 'CTO roadmap: 40 skills'],
    ['modern-cto', 'Reading list for modern CTOs'],
    ['saas-launch-checklist', 'SaaS launch checklist'],
    ['incident-report-templates', 'Incident report templates'],
    ['cron-mistakes', '20 cron job mistakes and fixes'],
    ['caching-mistakes', '20 caching mistakes and fixes'],
    ['ship10x', '30 ways to ship faster with AI'],
    ['md-files/md-files', 'Every .md file a repository needs, with templates'],
  ],
  'Website text files': [
    ['adstxt/ads.txt', 'Guide to ads.txt, app-ads.txt and sellers.json'],
    ['humnstxt/humans.txt', 'Guide to humans.txt'],
    ['security-txt/security.txt', 'Guide to security.txt'],
  ],
};

// [GitHub repository, what it does]. Write owner/name when the owner is not ckgiri.
const projects = {
  'Apps and websites': [
    ['hostwall/hostwall', 'Free firewall for your website'],
    ['bucketfox/bucketfox', 'Browse files on S3, Azure, Google Cloud, SFTP and FTP'],
    ['pingfirehq/pingfire', 'Self-hosted uptime monitoring'],
    ['jsonpilot/jsonpilot', 'Check, format, repair and convert JSON'],
    ['smtpchecker', 'Test an SMTP server and email DNS records'],
    ['httpaudit/httpaudit', 'Website security check, graded A+ to F'],
    ['headerschecker/headerschecker', 'Check the security headers of a website'],
    ['shrinkr-web', 'Online image compressor and resizer'],
    ['magemailer/magento-2-smtp', 'SMTP and email log for Magento 2'],
  ],
  'AI crawlers and bots': [
    ['ai-bots-db/ai-bots-db', 'Open database of AI crawlers and bots'],
    ['ai-bot-guard/ai-bot-guard', 'Decide which AI bots can visit your website'],
    ['botlens/botlens', 'See which AI crawlers visit your site'],
    ['botlens-action', 'GitHub Action that checks robots.txt changes'],
    ['botfence', 'Choose which bots can read your site'],
    ['noaibot', 'Block 200+ AI bots'],
    ['aicrawlers', 'List of AI crawlers with blocking rules'],
    ['isaibot', 'Check if a user agent is an AI bot'],
    ['trustbot', 'Verify that a bot is real'],
    ['trustbot-ishuman', 'Score how likely a visitor is human'],
    ['trustbot-lists', 'Known bots and their official IP ranges'],
    ['trustbot-sign', "Sign your own bot's requests"],
    ['user-agents-txt/user-agents.txt', 'Plain-text lists of bot user agents'],
    ['robots-dot-txt/robots.txt', 'Check, test and generate robots.txt'],
    ['llms-dot-txt/llms-txt', 'Generate and validate llms.txt'],
  ],
  'Privacy and personal data': [
    ['dpdpjs/dpdp.js', "Consent banner for India's DPDP Act, with proof on your server"],
    ['dpdp-india/dpdp-india', 'Find and mask Aadhaar, PAN, phone and UPI in text'],
    ['dpdp-scanner', 'Find personal data in code and database schemas'],
    ['react-consent-bar', 'DPDP and GDPR consent for React'],
    ['next-consent-bar', 'DPDP and GDPR consent for Next.js'],
    ['crumbr', 'Find every cookie your site sets'],
    ['befog', 'Hide personal data in text, logs and AI prompts'],
    ['invisbl', 'Mask API keys, passwords and card numbers'],
    ['untrack', 'Remove tracking parameters from URLs'],
  ],
  'Security and login': [
    ['guessable', 'Rate how easy a password is to guess'],
    ['jwtly', 'Sign and verify JWTs, rotate refresh tokens'],
    ['refreshonce', 'Renew an expired login once and retry requests'],
    ['crumbjar', 'Type-safe cookies for browsers and servers'],
    ['upload-magic', 'Detect fake and dangerous file uploads'],
    ['ssrf-safe', 'Fetch URLs safely from servers and AI agents'],
    ['shellsafe', 'Check shell commands before an AI agent runs them'],
    ['safemd', 'Make AI-generated Markdown safe to show'],
    ['freshgate', 'Block npm packages published too recently'],
    ['ssldays', 'Days left on SSL certificates'],
    ['trueip', 'Real client IP address behind proxies'],
    ['realaddr', 'Real client IP for Next.js, Hono, Express and Workers'],
    ['ip-ranges/cloud-ip-ranges', 'Official IP ranges of cloud providers'],
  ],
  'Images and files': [
    ['html2shot/html2shot', 'Screenshot any HTML element'],
    ['shrinkr', 'Resize, compress and convert images in the browser'],
    ['squishfly', 'Compress images to a target size before upload'],
    ['heicly', 'Convert HEIC photos to JPEG, PNG or WebP'],
    ['heicify', 'Convert HEIC photos and keep their colors'],
    ['exifless', 'Remove location and other metadata from photos'],
    ['blurly', 'Blurred image placeholders'],
    ['avatarly', 'SVG avatars from names or emails'],
    ['favikon', 'Every favicon size from one logo'],
    ['react-favikon', 'Live favicon badges for React'],
    ['qrmake', 'Generate QR codes'],
    ['xlsxport', 'Export JSON to Excel files'],
    ['docxtext', 'Get the text out of Word files'],
  ],
  'Text, email and data': [
    ['unclutter', 'Extract the main article from a web page'],
    ['textalike', 'Score how similar two texts are'],
    ['similarly', 'Fuzzy matching with 9 algorithms'],
    ['plurly', 'Plural and singular English words'],
    ['loremly/loremly', 'Lorem ipsum text and placeholder images'],
    ['mdmatter', 'Read and write Markdown front matter'],
    ['jsonchecker', 'JSON errors with plain-English fixes'],
    ['yamlchecker', 'YAML errors with plain-English fixes'],
    ['inboxok', 'Fast email validation with typo suggestions'],
    ['validmail', 'Server-side email validation with DNS checks'],
    ['humanbytes', 'Convert bytes to readable sizes and back'],
    ['durationly', 'Parse and format durations such as 2h 30m'],
    ['pivotr', 'Pivot tables for arrays of objects'],
    ['intlkit/countries', 'Country codes, names, flags and dial codes'],
    ['intlkit/intlkit', 'Phone number toolkit, in early development'],
  ],
  'Website building': [
    ['pagetour', 'Guided tour of a web page'],
    ['dismissible', 'Close popups on Escape, outside clicks and Back'],
    ['scrollock', 'Stop the page scrolling behind a modal'],
    ['scrollkeep', 'Return people to their place in long lists'],
    ['hotkeyed', 'Keyboard shortcuts for web apps'],
    ['freshtab', 'Reload old browser tabs after a deploy'],
    ['codelightjs/codelight.js', 'Syntax highlighting for live code'],
    ['fontfly', 'Host Google Fonts on your own site'],
    ['alttext', 'Find images with missing or poor alt text'],
    ['hreflang', 'Create and check hreflang links'],
    ['deadroute', 'Find broken internal links and unreachable pages'],
    ['inpspy', 'Find what makes clicks slow'],
    ['web-manifest/webmanifest', 'Check and generate web app manifests'],
  ],
  'Requests, caching and webhooks': [
    ['retrycall', 'Retry async functions, with timeouts'],
    ['againly', 'Retry failed operations with backoff'],
    ['calmfn', 'Debounce and throttle'],
    ['cachefor', 'In-memory cache with times such as 5m'],
    ['twiceless', 'Stop the same request from running twice'],
    ['hookseal', 'Verify webhook signatures'],
    ['hooksend', 'Send webhooks reliably'],
    ['fourohfour', 'HTTP status codes and error responses'],
    ['anyhash', 'Stable hashes for any JavaScript value'],
    ['stablify', 'JSON with sorted keys'],
    ['dittoly', 'Deep equality and diffs'],
  ],
  'Command line and code quality': [
    ['depsize/depsize', 'Find what makes node_modules so big'],
    ['diffbrief', 'Know what to read first in a large pull request'],
    ['reusefirst', 'Catch new code that copies an existing helper'],
    ['snipfly', 'Keep code examples in docs up to date'],
    ['namepilot', 'Find a project name that is free everywhere'],
    ['freezetime', 'Stop the date in JavaScript tests'],
    ['tickbar', 'Progress bars for the command line'],
    ['quizzo', 'Interactive command line prompts'],
    ['termwrap', 'Wrap and align terminal text'],
    ['treestop', 'Stop a process and wait until its children are gone'],
    ['endtree', 'Kill a process and all its children'],
  ],
};

// Sold on Amazon Kindle. Each repository describes one book.
const books = {
  'Leadership, careers and money': [
    ['books', 'All books by CK Giri'],
    ['chase-boring-wealth', 'Chase Boring Wealth'],
    ['ship-ugly-first', 'Ship Ugly First'],
    ['the-cost-of-clever', 'The Cost of Clever'],
    ['the-cto-mindset', 'The CTO Mindset'],
    ['the-quiet-moat', 'The Quiet Moat'],
    ['the-ugly-mindset', 'The Ugly Mindset'],
  ],
};

const flat = (lists) => Object.values(lists).flat();
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const demoUrl = (name) => `${SITE}${name}/`;
const repoUrl = (name) => `https://github.com/${name.includes('/') ? name : `ckgiri/${name}`}`;

const title = 'Free browser tools and guides by CK Giri';
const description = `${flat(demos).length} free, open-source tools to try in your browser, and ${flat(guides).length} guides on privacy, AI, Shopify, Magento and technology careers, and ${flat(projects).length} more open-source projects.`;

const groups = (lists, url, label = (id) => esc(id.split('/').pop())) =>
  Object.entries(lists)
    .map(
      ([name, items]) => `      <section>
        <h3>${esc(name)}</h3>
        <ul>
${items.map(([id, text]) => `          <li><a href="${url(id)}">${esc(text)}</a> <span>${label(id)}</span></li>`).join('\n')}
        </ul>
      </section>`,
    )
    .join('\n');

const author = { '@type': 'Person', name: 'CK Giri', url: 'https://ckgiri.com', sameAs: ['https://github.com/ckgiri'] };
const data = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: title,
  description,
  url: SITE,
  author,
  mainEntity: {
    '@type': 'ItemList',
    itemListElement: flat(demos).map(([id, name], i) => ({ '@type': 'ListItem', position: i + 1, name, url: demoUrl(id) })),
  },
};

writeFileSync(
  'index.html',
  `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="google-site-verification" content="Hgap0RunCbWdjA7SpwtE4XqvS23tQIcc4yBiX4QWVUs">
<title>${title}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:url" content="${SITE}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:image" content="https://avatars.githubusercontent.com/u/15726245?v=4">
<meta name="twitter:card" content="summary">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 16 16'%3E%3Crect width='16' height='16' rx='3' fill='%230b6b4f'/%3E%3Cpath d='M4 5h8M4 8h8M4 11h5' stroke='white' stroke-width='1.5'/%3E%3C/svg%3E">
<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>
<style>
:root { --bg: #fbfcfb; --ink: #17211d; --soft: #5a6862; --line: #d8dfdb; --link: #0b6b4f; }
@media (prefers-color-scheme: dark) { :root { --bg: #111715; --ink: #e6ece9; --soft: #9aa8a2; --line: #2b3632; --link: #6fd0ae; } }
* { box-sizing: border-box; }
body { margin: 0; background: var(--bg); color: var(--ink); font: 17px/1.5 system-ui, sans-serif; }
main, header, footer { max-width: 64rem; margin: 0 auto; padding: 0 1.25rem; }
header { padding-top: 4rem; }
h1 { font-size: clamp(2rem, 6vw, 3.25rem); line-height: 1.1; letter-spacing: -0.02em; margin: 0 0 1rem; text-wrap: balance; }
header p { max-width: 38rem; margin: 0; color: var(--soft); font-size: 1.15rem; }
h2 { font-size: 1.6rem; margin: 4rem 0 0.25rem; }
h2 + p { margin: 0 0 1.5rem; color: var(--soft); }
section { border-top: 1px solid var(--line); padding: 1.25rem 0 1.75rem; display: grid; gap: 0.75rem 2rem; }
h3 { font-size: 1rem; margin: 0; line-height: 1.5; }
ul { list-style: none; margin: 0; padding: 0; }
li { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0 1rem; padding: 0.35rem 0; }
li span { color: var(--soft); font-size: 0.9rem; overflow-wrap: anywhere; }
a { color: var(--link); text-underline-offset: 0.2em; text-decoration-thickness: 1px; }
a:hover { text-decoration-thickness: 2px; }
a:focus-visible { outline: 2px solid var(--link); outline-offset: 3px; }
footer { padding-top: 2rem; padding-bottom: 4rem; color: var(--soft); }
@media (min-width: 46rem) { section { grid-template-columns: 14rem 1fr; } }
</style>
</head>
<body>
<header>
  <h1>Free browser tools and guides</h1>
  <p>Made by <a href="https://ckgiri.com">CK Giri</a>. The tools and guides are free and the source is on <a href="https://github.com/ckgiri">GitHub</a>.</p>
</header>
<main>
  <h2 id="tools">Try in your browser</h2>
  <p>${flat(demos).length} live pages. Nothing to install.</p>
${groups(demos, demoUrl, (id) => `<a href="${repoUrl(id)}">${esc(id)}</a>`)}
  <h2 id="guides">Read on GitHub</h2>
  <p>${flat(guides).length} guides and checklists in plain English.</p>
${groups(guides, repoUrl)}
  <h2 id="projects">More open-source projects</h2>
  <p>${flat(projects).length} apps, JavaScript packages and command line tools.</p>
${groups(projects, repoUrl)}
  <h2 id="books">Books</h2>
  <p>Written by CK Giri and sold on Amazon Kindle.</p>
${groups(books, repoUrl)}
</main>
<footer>
  <p>Also on <a href="https://github.com/ckgiri?tab=repositories">GitHub</a> and <a href="https://www.npmjs.com/~ckgiri">npm</a>.</p>
</footer>
</body>
</html>
`,
);

const pages = [SITE, ...flat(demos).map(([id]) => demoUrl(id)), `${demoUrl('delete-my-data-india')}hi/`];
writeFileSync(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((url) => `  <url><loc>${url}</loc>${url === SITE ? `<lastmod>${UPDATED}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`,
);

// Only the robots.txt at the root of the site counts, so it also names the sitemaps of known-ai-bots, HumanEngineOptimization and Awesome-GEO.
writeFileSync('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\nSitemap: ${demoUrl('known-ai-bots')}sitemap.xml\nSitemap: ${demoUrl('HumanEngineOptimization')}sitemap.xml\nSitemap: ${demoUrl('Awesome-GEO')}sitemap.xml\n`);
console.log(`${pages.length} pages in the sitemap, ${flat(guides).length} guides, ${flat(projects).length} projects`);
