# Austin K. — Portfolio Universe

A static site (no build step). Open `index.html` through any web server.

## Run locally
```bash
node server.js        # http://localhost:5173
```

## Deploy to Cloudflare Pages (recommended)
Option A — drag & drop: Cloudflare dashboard → Workers & Pages → Create → Pages → **Upload assets** → drag this whole folder → Deploy. You get `https://<name>.pages.dev`.

Option B — command line (opens a browser to log in to your Cloudflare account):
```bash
npx wrangler pages deploy . --project-name austin-k-portfolio
```

## Get found on Google
1. After you have your address (the `.pages.dev` link or your own domain), run:
   ```bash
   node build-seo.js https://your-address
   ```
   This adds canonical links, social-share tags, a sitemap and robots.txt. Re-deploy afterwards.
2. Add the site at https://search.google.com/search-console (and Bing Webmaster Tools), then submit `https://your-address/sitemap.xml`.
3. Link to it from your Fiverr and Upwork profiles, WhatsApp bio and social pages — links from real profiles speed up indexing.
4. Ranking for a broad name like "Austin K." takes time and competition is high; searches like "Austin K Shopify developer" or your own domain name will work first. A custom domain (Cloudflare Registrar) helps.

## Deploy elsewhere (pick one)
- **Netlify**: drag the whole `austin-portfolio` folder onto app.netlify.com/drop
- **Vercel**: `npx vercel --prod` inside this folder
- **GitHub Pages / Cloudflare Pages**: push the folder, set the publish directory to the root

## Structure
| Path | What |
|---|---|
| `index.html` | Master hub: hero, 3D portal gateway, 4 portfolios, AI video, live reels, contact |
| `web/` | Web Studio: 3D showroom + 13 sites (5 WordPress, 3 Wix, 4 Shopify, 1 3D animation) |
| `interiors/` | 3D house + 6 walk-inside rooms |
| `dev/` | Mobile app prototypes, Shopify Liquid, playable game |
| `worlds/` | Minecraft, FiveM, Cobblemon, Roblox 3D worlds |
| `js/data.js` | **All content lives here** |

## Make it yours (all in `js/data.js`)
1. **Real client links** — set `url:'https://…'` on any site in `SITES`; it then opens that live site in a new tab.
2. **Real video** — drop MP4s into `media/` and set `video:'media/your-file.mp4'` (relative to the page; for pages in subfolders use `../media/…`). Until then the reels are generated animations.
3. **Driver photo for the car site** — save a photo of you in the car with sunglasses as `assets/austin-car.jpg`; it replaces the default photo automatically.
4. **Contact details, Fiverr/Upwork links** — top of `js/data.js`.

Note: all 13 sites, 6 rooms, apps and worlds are showcase builds made for this portfolio. Swap in real project links/videos as you collect them.

## Agency accounts (sign-up, login, dashboard, admin)
- Server code: `worker/index.js`, database tables: `worker/schema.sql`, config: `wrangler.jsonc` (D1 database `allexpert-agency`).
- Deploy everything with: `npx wrangler deploy`
- Freelancers sign up at `/agency/signup.html`, edit their profile at `/agency/dashboard.html` and submit it for review.
- Admins review at `/agency/admin.html` (approve, reject with a note, give the green tick). Only approved profiles show on `/agency/freelancers.html`.
- Nobody becomes admin by signing up. To make an account admin, sign up first, then run:
  `npx wrangler d1 execute allexpert-agency --remote --command "UPDATE users SET role='admin' WHERE email='YOUR@EMAIL'"`
- Reset a forgotten password: delete the account and let them sign up again:
  `npx wrangler d1 execute allexpert-agency --remote --command "DELETE FROM users WHERE email='THEIR@EMAIL'"`
