// Injects SEO tags into every page and writes sitemap.xml + robots.txt.
// Run with your live address once you know it:   node build-seo.js https://your-site.pages.dev
// (re-run any time; it replaces its own block between <!--seo--> markers)
const fs = require('fs'), path = require('path');
const base = (process.argv[2] || '').replace(/\/+$/, '');
const NAME = 'Austin K.';
const pages = {
  'index.html': ['Austin K. — Web Designer, Shopify & WordPress Developer, Game Dev & AI Video', 'Portfolio of Austin K.: WordPress, Wix and Shopify websites, 3D interior design showrooms, mobile apps, Shopify Liquid, Minecraft, FiveM, Cobblemon and Roblox development, and AI video. Hire on Fiverr or Upwork.'],
  'web/index.html': ['Web Studio — WordPress, Wix & Shopify Websites | Austin K.', 'Live showcase websites by Austin K.: WordPress, Wix, Shopify, 3D animation and custom code, shown in an interactive 3D showroom.'],
  'web/site.html': ['Showcase Website | Austin K.', 'Showcase website built by Austin K. on WordPress, Wix or Shopify.'],
  'web/car.html': ['Apex Motors — Luxury Car Dealership Website (WordPress) | Austin K.', 'A luxury car dealership website with a 3D car configurator, built on WordPress by Austin K.'],
  'web/bike.html': ['VoltRide — Electric Powerbike Website (WordPress) | Austin K.', 'An electric powerbike brand website with a 3D bike and ride modes, built on WordPress by Austin K.'],
  'web/anim3d.html': ['Orbit Studio — 3D Animation Studio Website | Austin K.', 'A scroll-driven 3D animation studio website built with Three.js by Austin K.'],
  'interiors/index.html': ['Interior Design Showrooms — Walk-Through 3D House | Austin K.', 'Six interior designs in an interactive 3D house: living room, bedroom, kitchen, office, bathroom and cinema lounge. Click a room and walk inside.'],
  'interiors/room.html': ['Interior Design Room Walkthrough | Austin K.', 'Walk inside a 3D interior design showroom by Austin K.'],
  'dev/index.html': ['Mobile Apps, Shopify Liquid & Game Development | Austin K.', 'Interactive mobile app prototypes, Shopify Liquid code and a playable browser game by Austin K.'],
  'worlds/index.html': ['Minecraft, FiveM, Cobblemon & Roblox Development | Austin K.', 'Game development portfolio by Austin K.: Minecraft servers and builds, FiveM scripts and maps, Cobblemon servers and Roblox games, with explorable 3D worlds.'],
  'agency/index.html': ['AllExpert Studio — Vetted Freelance Agency by Austin K.', 'AllExpert Studio is an agency of vetted freelancers for web and e-commerce, game development, AI automation, 3D design and video. Lagos, Nigeria — serving clients worldwide.'],
  'agency/about.html': ['About — AllExpert Studio Agency', 'About AllExpert Studio, a vetted freelance agency founded by Austin K. in Lagos, Nigeria.'],
  'agency/services.html': ['Services — AllExpert Studio Agency', 'Web and e-commerce, Shopify, WordPress, Roblox, FiveM, Minecraft, AI automation, 3D and video services from vetted freelancers.'],
  'agency/freelancers.html': ['Freelancers — AllExpert Studio Agency', 'Meet the vetted freelancers on the AllExpert Studio roster.'],
  'agency/contact.html': ['Contact — AllExpert Studio Agency', 'Send your project details to AllExpert Studio and get matched with the right freelancer.'],
  'agency/apply.html': ['Join the roster — AllExpert Studio Agency', 'Freelancers can apply to join the AllExpert Studio roster.'],
};
const COUNTRIES = ['Nigeria','United States','United Kingdom','Canada','Australia','New Zealand','Ireland','Germany','France','Netherlands','Spain','Italy','Sweden','Norway','Denmark','Switzerland','United Arab Emirates','Saudi Arabia','Qatar','South Africa','Ghana','Kenya','Egypt','India','Singapore','Malaysia','Philippines','Brazil','Mexico','Japan'];
const WORLD_KW = ['USA','UK','Canada','Australia','Dubai UAE','Germany','South Africa','Ghana','Kenya','India','Singapore'].map(c => 'web designer ' + c + ', Shopify developer ' + c).join(', ');
const KW = {
  'index.html': 'web designer Lagos, web developer Nigeria, WordPress developer Lagos, Shopify developer Nigeria, Wix designer Nigeria, Shopify expert, Shopify Liquid developer, freelance web designer worldwide, ecommerce website developer, website design Lagos Nigeria, interior design visualization, 3D interior design, 3D walkthrough, mobile app developer Nigeria, Flutter developer, React Native developer, game developer Nigeria, Roblox developer, Roblox scripter, FiveM developer, FiveM scripts, FiveM server setup, Minecraft server developer, Minecraft builder, Cobblemon server, AI video creator, AI video ads, 3D animation website, hire freelancer Fiverr, hire freelancer Upwork, Austin K, Austin K web developer, Phase 4 Lagos, Hot Skyline Lagos, hire remote web developer, Fiverr web developer, Fiverr Shopify expert, Fiverr WordPress developer, Fiverr Wix expert, Fiverr Roblox developer, Fiverr FiveM developer, Fiverr Minecraft server, Fiverr AI video, Upwork web developer, Upwork Shopify developer, Upwork WordPress developer, Upwork game developer, hire freelancer on Fiverr, hire freelancer on Upwork, Shopify landing page design, Shopify store setup, fix Wix website, fix Framer website, Base44 app developer, Base44 bug fix, Replit AI app fix, n8n automation expert, Shopify n8n automation, AI chatbot developer, WhatsApp AI chatbot, AI voice receptionist Vapi, GoHighLevel automation, Calendly Notion CRM setup, restaurant menu design,  freelance developer worldwide, Africa web developer, international freelance web designer, ' + WORLD_KW,
  'web/index.html': 'WordPress website design, Wix website design, Shopify store design, ecommerce website, 3D animation website, website portfolio Lagos, web designer Nigeria, hire web developer',
  'interiors/index.html': 'interior design Lagos, 3D interior design, interior visualization Nigeria, virtual home tour, walkthrough 3D room, living room design, bedroom design, kitchen design, home office design, bathroom design, cinema room design',
  'dev/index.html': 'mobile app developer Nigeria, Flutter app, React Native app, Shopify Liquid code, Shopify theme developer, browser game developer, HTML5 game',
  'worlds/index.html': 'Roblox developer, Roblox scripter, Roblox obby, Roblox tycoon, FiveM developer, FiveM scripts, FiveM MLO, QBCore, ESX, Minecraft server setup, Minecraft plugins, Minecraft builder, Cobblemon server, Cobblemon datapack, game developer Nigeria'
};
// Cloudflare serves pages without .html (and /dir/ for index.html); use those exact addresses so Google sees no redirects
const clean = f => f === 'index.html' ? '' : f.replace(/index.html$/, '').replace(/.html$/, '');
const rel = f => (f.match(/\//g) || []).length ? '../'.repeat((f.match(/\//g) || []).length) : '';
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
for (const [file, [title, desc]] of Object.entries(pages)) {
  const p = path.join(__dirname, file); if (!fs.existsSync(p)) continue;
  let h = fs.readFileSync(p, 'utf8');
  const url = base ? base + '/' + clean(file) : '';
  let b = `<!--seo-->\n<title>${esc(title)}</title>\n<meta name="description" content="${esc(desc)}">\n<meta name="robots" content="index,follow,max-image-preview:large">\n${KW[file] ? `<meta name="keywords" content="${esc(KW[file])}">\n` : ''}<meta name="author" content="${NAME}">\n<meta name="geo.region" content="NG-LA"><meta name="geo.placename" content="Lagos, Nigeria"><meta name="geo.position" content="6.5244;3.3792"><meta name="ICBM" content="6.5244, 3.3792">\n<meta name="language" content="en"><meta property="og:locale" content="en_NG">\n<meta name="theme-color" content="#06060a">\n<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="website"><meta property="og:site_name" content="${NAME}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary_large_image">
`;
  if (url) b += `<link rel="alternate" hreflang="x-default" href="${url}"><link rel="alternate" hreflang="en" href="${url}"><link rel="alternate" hreflang="en-ng" href="${url}">${['us','gb','ca','au','ae','za','gh','ke','in','sg'].map(r => `<link rel="alternate" hreflang="en-${r}" href="${url}">`).join('')}\n<link rel="canonical" href="${url}">\n<meta property="og:url" content="${url}">\n<meta property="og:image" content="${base}/assets/austin.png">\n`;
  if (file === 'index.html') {
    const addr = { '@type': 'PostalAddress', streetAddress: 'Phase 4, Hot Skyline', addressLocality: 'Lagos', addressRegion: 'Lagos', addressCountry: 'NG' };
    const sameAs = ['https://www.fiverr.com/s/P44BydL', 'https://www.upwork.com/freelancers/~01f613dc851c67b68a?mp_source=share'];
    const offers = ['Web design', 'Shopify store development', 'Shopify Liquid coding', 'WordPress development', 'Wix website design', 'Interior design visualization', 'Mobile app development', 'Roblox development', 'FiveM scripting', 'Minecraft server setup', 'Cobblemon server setup', 'AI video production'].map(n => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n } }));
    const ld = { '@context': 'https://schema.org', '@graph': [
      { '@type': 'Person', '@id': base + '/#austin', name: NAME, jobTitle: 'Web Designer, Shopify & WordPress Developer, Game Developer, Interior Visualizer, AI Video Creator', email: 'mailto:maxkafarati@gmail.com', telephone: '+2348072470751', address: addr, ...(base ? { url: base + '/', image: base + '/assets/austin.png' } : {}), sameAs, knowsAbout: ['WordPress', 'Wix', 'Shopify', 'Shopify Liquid', 'Interior design', '3D visualization', 'Mobile app development', 'Game development', 'Minecraft', 'FiveM', 'Cobblemon', 'Roblox', 'AI video'] },
      { '@type': 'ProfessionalService', '@id': base + '/#service', name: 'Austin K. — Web, Interior, App & Game Development', description: 'Websites (WordPress, Wix, Shopify), 3D interior showrooms, mobile apps, Minecraft / FiveM / Cobblemon / Roblox development and AI video, based in Lagos, Nigeria and serving clients worldwide.', ...(base ? { url: base + '/', image: base + '/assets/austin.png' } : {}), telephone: '+2348072470751', email: 'maxkafarati@gmail.com', address: addr, geo: { '@type': 'GeoCoordinates', latitude: 6.5244, longitude: 3.3792 }, areaServed: [{ '@type': 'City', name: 'Lagos' }].concat(COUNTRIES.map(n => ({ '@type': 'Country', name: n })), [{ '@type': 'Place', name: 'Worldwide' }]), sameAs, makesOffer: offers }
    ] };
    b += `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n`;
  }
  b += '<!--/seo-->';
  h = h.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, '');
  h = h.replace(/<title>[\s\S]*?<\/title>\s*/i, '');
  h = h.replace(/<meta name="description"[^>]*>\s*/i, '');
  h = h.replace(/(<meta name="viewport"[^>]*>)/i, `$1\n${b}`);
  fs.writeFileSync(p, h);
}
if (base) {
  const urls = Object.keys(pages).filter(f => !['web/site.html', 'interiors/room.html'].includes(f)).map(f => base + '/' + clean(f));
  SITES_IDS = ['estate', 'resto', 'fashion', 'lumen', 'pulse', 'gala', 'kicks', 'aura', 'nomad', 'brew'].map(i => `${base}/web/site?id=${i}`);
  ['living', 'bedroom', 'kitchen', 'office', 'bath', 'lounge'].forEach(r => urls.push(`${base}/interiors/room?r=${r}`));
  fs.writeFileSync(path.join(__dirname, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.concat(SITES_IDS).map(u => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc></url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(__dirname, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
  console.log('SEO + sitemap written for', base);
} else {
  fs.writeFileSync(path.join(__dirname, 'robots.txt'), 'User-agent: *\nAllow: /\n');
  console.log('SEO tags written (no domain yet). Re-run with your URL to add canonical tags and sitemap.');
}
