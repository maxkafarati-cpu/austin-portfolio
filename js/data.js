/* ============ EDIT THIS FILE TO UPDATE THE WHOLE PORTFOLIO ============
   - Put real client/live links in `url` (opens in a new tab instead of the built-in showcase build)
   - Put real MP4 screen recordings in /media and set `video:'media/yourfile.mp4'`
   The reels fall back to a live generated animation if a video is missing. */
window.AK = {
  name: 'Austin K.',
  phone: '+2348072470751',
  email: 'maxkafarati@gmail.com',
  location: 'Phase 4, Hot Skyline, Lagos, Nigeria',
  fiverr: 'https://www.fiverr.com/s/P44BydL',
  upwork: 'https://www.upwork.com/freelancers/~01f613dc851c67b68a?mp_source=share',
  whatsapp: 'https://wa.me/2348072470751?text=Hi%20Austin%2C%20I%20saw%20your%20portfolio',
  cutout: '',   // set to 'assets/austin-cutout.png' after adding a background-free photo
  github: 'maxkafarati-cpu',   // your GitHub username — turns on the GitHub section and footer link
  roles: ['Web Designer', 'WordPress · Wix · Shopify Expert', 'Interior Design Visualizer', 'Mobile App Developer', 'Shopify Liquid Coder', 'Game Developer', 'Minecraft · FiveM · Cobblemon · Roblox Builder', 'AI Video Creator']
};

/* Web portfolio — 5 WordPress, 3 Wix, 4 Shopify, 1 3D animation site (13 builds) */
window.SITES = [
  // ---------- WORDPRESS (5)
  {id:'car', file:'car.html', platform:'WordPress', name:'Apex Motors', cat:'Luxury Car Dealership', color:'#e11d48', reel:'browser', video:''},
  {id:'bike', file:'bike.html', platform:'WordPress', name:'VoltRide Powerbikes', cat:'Electric Powerbike Brand', color:'#22d3ee', reel:'browser', video:''},
  {id:'estate', platform:'WordPress', name:'Crestview Estates', cat:'Luxury Real Estate', color:'#d4a64a', reel:'browser', video:'',
    font:"'Playfair Display'", bg:'#0b0c10', ink:'#f3efe6', a:'#d4a64a', a2:'#8c6a22', hero:'split', emoji:'🏛️',
    tag:'Find a home that feels like a statement.', sub:'Curated villas, penthouses and estates with 3D walkthroughs, mortgage tools and instant booking.',
    items:[['Skyline Penthouse','🌆','$2.4M'],['Palm Villa','🏝️','$3.1M'],['Glass House','🏡','$1.8M'],['Marina Loft','🛥️','$1.2M'],['Hillside Estate','⛰️','$4.6M'],['Garden Duplex','🌿','$980K']],
    feats:[['3D Virtual Tours','Walk every property from your phone.'],['Smart Search','Filter by price, size, view and vibe.'],['Agent Booking','Book a viewing in two taps.']]},
  {id:'resto', platform:'WordPress', name:'Ember & Oak', cat:'Fine Dining Restaurant', color:'#f97316', reel:'browser', video:'',
    font:"'Playfair Display'", bg:'#100a07', ink:'#f7ecdf', a:'#f97316', a2:'#a8430a', hero:'center', emoji:'🔥',
    tag:'Fire. Smoke. Feast.', sub:'Wood-fired plates, craft cocktails and a table that tells a story. Reserve online in seconds.',
    items:[['Smoked Short Rib','🥩','$34'],['Charred Octopus','🐙','$29'],['Truffle Fettuccine','🍝','$26'],['Oak Old Fashioned','🥃','$16'],['Burnt Cheesecake','🍰','$14'],['Fire Roasted Veg','🥕','$18']],
    feats:[['Online Reservations','Live table availability.'],['Digital Menu','Photo-first, always updated.'],['Private Events','Book the whole house.']]},
  {id:'fashion', platform:'WordPress', name:'Maison Noir', cat:'Fashion Magazine & Blog', color:'#f472b6', reel:'browser', video:'',
    font:"'Bebas Neue'", bg:'#0a0a0a', ink:'#ffffff', a:'#f472b6', a2:'#9d174d', hero:'split', emoji:'🕶️',
    tag:'WEAR THE NIGHT.', sub:'A fashion journal for the bold — editorials, lookbooks and street culture, beautifully published.',
    items:[['Noir Editorial','📸','Issue 12'],['Street Code','👟','Issue 11'],['Tailored Rebellion','🧥','Issue 10'],['Gold Hour','✨','Issue 09'],['Atelier Notes','🧵','Issue 08'],['Neon Runway','💃','Issue 07']],
    feats:[['Magazine Layouts','Editorial grids that breathe.'],['Membership','Paywalled premium stories.'],['Lookbook Shop','Shop looks straight from stories.']]},
  // ---------- WIX (3)
  {id:'lumen', platform:'Wix', name:'Lumen Studio', cat:'Photography Portfolio', color:'#a78bfa', reel:'browser', video:'media/wix-framer-fix.mp4',
    font:"'Space Grotesk'", bg:'#0a0a12', ink:'#f1f0ff', a:'#a78bfa', a2:'#5b3fd0', hero:'center', emoji:'📷',
    tag:'We catch light for a living.', sub:'Weddings, brands and portraits shot with a cinematic eye. Galleries that load fast and feel alive.',
    items:[['Golden Wedding','💍','Gallery'],['Brand Stories','🏷️','Gallery'],['City Nights','🌃','Gallery'],['Portrait Series','🧑‍🎨','Gallery'],['Travel Frames','🧭','Gallery'],['Fashion Film','🎞️','Gallery']],
    feats:[['Client Proofing','Private galleries with favourites.'],['Booking Calendar','Sessions booked online.'],['Print Store','Sell prints directly.']]},
  {id:'pulse', platform:'Wix', name:'Pulse Fitness', cat:'Gym & Coaching', color:'#84cc16', reel:'browser', video:'',
    font:"'Bebas Neue'", bg:'#070a05', ink:'#f4ffe6', a:'#84cc16', a2:'#3f6212', hero:'split', emoji:'💪',
    tag:'BUILD THE BODY. OWN THE DAY.', sub:'Classes, personal coaching and memberships with online booking and progress tracking.',
    items:[['HIIT Blast','🔥','6:00 AM'],['Strength Lab','🏋️','8:00 AM'],['Yoga Flow','🧘','12:00 PM'],['Boxing Cardio','🥊','5:30 PM'],['Spin Night','🚴','7:00 PM'],['Mobility','🤸','9:00 PM']],
    feats:[['Class Booking','Reserve a spot, get reminders.'],['Memberships','Monthly plans with auto billing.'],['Coach Profiles','Meet the team.']]},
  {id:'gala', platform:'Wix', name:'Gala Events', cat:'Event Planning', color:'#fb7185', reel:'browser', video:'',
    font:"'Playfair Display'", bg:'#10080b', ink:'#fff0f2', a:'#fb7185', a2:'#9f1239', hero:'center', emoji:'🥂',
    tag:'Unforgettable, down to the last detail.', sub:'Weddings, galas and launches planned end to end with mood boards and live RSVP.',
    items:[['Royal Wedding','👰','Package'],['Corporate Gala','🎩','Package'],['Birthday Luxe','🎂','Package'],['Product Launch','🚀','Package'],['Garden Party','🌸','Package'],['Award Night','🏆','Package']],
    feats:[['Mood Boards','See your event before it happens.'],['RSVP Manager','Guests confirm online.'],['Vendor Network','Trusted caterers, DJs & decor.']]},
  // ---------- SHOPIFY (4)
  {id:'kicks', platform:'Shopify', name:'Kicks District', cat:'Sneaker Store', color:'#facc15', reel:'browser', video:'media/shopify-landing.mp4', store:true,
    font:"'Syne'", bg:'#09090b', ink:'#fafafa', a:'#facc15', a2:'#a16207', hero:'split', emoji:'👟',
    tag:'Fresh pairs. Zero fakes.', sub:'Limited drops, verified authentic. Fast checkout, live stock and size alerts.',
    items:[['Phantom Runner','👟','$180'],['Court Legend','👞','$145'],['Void High','🥾','$210'],['Aero Slide','🩴','$75'],['Street Knit','👟','$130'],['Gold Rush Lo','👟','$260']],
    feats:[['Drop Countdown','Hype timers and early access.'],['Size Finder','Right fit, first time.'],['One-Page Checkout','Apple Pay, cards, wallets.']]},
  {id:'aura', platform:'Shopify', name:'Aura Skin', cat:'Beauty & Skincare', color:'#fda4af', reel:'browser', video:'', store:true,
    font:"'Playfair Display'", bg:'#0f0b0c', ink:'#fff4f2', a:'#fda4af', a2:'#be5a69', hero:'center', emoji:'🧴',
    tag:'Glow, engineered.', sub:'Clean skincare with ritual bundles, subscriptions and a built-in skin quiz.',
    items:[['Radiance Serum','🧴','$48'],['Cloud Cream','🫙','$36'],['Dew Mist','💧','$22'],['Glow Mask','🎭','$30'],['Lip Elixir','💄','$18'],['Ritual Set','🎁','$99']],
    feats:[['Skin Quiz','Personalised routine builder.'],['Subscriptions','Refills on repeat, save 15%.'],['Reviews & UGC','Social proof built in.']]},
  {id:'nomad', platform:'Shopify', name:'Nomad Gear', cat:'Travel & Outdoor Bags', color:'#38bdf8', reel:'browser', video:'media/bag-ad.mp4', store:true,
    font:"'Space Grotesk'", bg:'#070b0f', ink:'#eef7ff', a:'#38bdf8', a2:'#0369a1', hero:'split', emoji:'🎒',
    tag:'Built for every border.', sub:'Weatherproof packs and carry-ons with lifetime repair and a 360° product viewer.',
    items:[['Summit 40L','🎒','$160'],['Carry-On Pro','🧳','$220'],['Sling Mini','👜','$65'],['Dry Duffel','🛍️','$110'],['Day Pack','🎒','$90'],['Tech Pouch','💼','$40']],
    feats:[['360° Viewer','Spin every product.'],['Bundles','Build your own travel kit.'],['Global Shipping','Duties calculated at checkout.']]},
  {id:'brew', platform:'Shopify', name:'Brew Lab', cat:'Coffee Roasters', color:'#c08457', reel:'browser', video:'', store:true,
    font:"'Bebas Neue'", bg:'#0d0907', ink:'#f6ebe0', a:'#c08457', a2:'#6f4424', hero:'center', emoji:'☕',
    tag:'ROASTED TO ORDER.', sub:'Single-origin beans delivered fresh with flexible subscriptions and brew guides.',
    items:[['Ethiopia Yirgacheffe','☕','$22'],['Colombia Huila','🫘','$19'],['Cold Brew Kit','🧊','$34'],['Espresso Blend','☕','$18'],['V60 Starter','🫖','$45'],['Gift Box','🎁','$60']],
    feats:[['Subscriptions','Pick grind, size and cadence.'],['Brew Guides','Content that sells beans.'],['Wholesale Portal','B2B pricing for cafés.']]},
  // ---------- 3D ANIMATION
  {id:'orbit', file:'anim3d.html', platform:'3D Animation', name:'Orbit Studio', cat:'3D Animation Studio Website', color:'#8b5cf6', reel:'ai', video:''},
  // ---------- CUSTOM CODE (daily builds: add new ones here)
  {id:'hearth', platform:'Custom Code', name:'Hearth & Bean', cat:'Coffee House Website', color:'#b9531f', reel:'browser', video:'', url:'https://coffee-shop.maxkafarati.workers.dev'},
  {id:'kafmax', platform:'Custom Code', name:'Kafmax Parfums', cat:'Perfume Store', color:'#c59a45', reel:'browser', video:'', url:'https://kafmax.maxkafarati.workers.dev'}
];

/* Interior design — 6 showrooms (walk inside) */
window.ROOMS = [
  {id:'living', name:'Modern Luxe Living', style:'Contemporary', color:'#e8c26a', video:'media/luxury-living.mp4', desc:'Warm walnut, brass accents and a floor-to-ceiling skyline view. Built for entertaining.', chips:['Walnut','Brass','Ivory boucle','Charcoal']},
  {id:'bedroom', name:'Zen Master Suite', style:'Japandi', color:'#c9b79c', desc:'A calm low-profile bed, soft linen layers and warm indirect lighting for deep rest.', chips:['Oak','Linen','Sand','Ink']},
  {id:'kitchen', name:"Chef's Kitchen", style:'Industrial Luxe', color:'#7dd3fc', desc:'Marble island, matte black cabinetry and pendant lighting made for serious cooking.', chips:['Marble','Matte black','Brass','Steel']},
  {id:'office', name:'Executive Office', style:'Modern Classic', color:'#a3e635', desc:'Dual-monitor command desk, library wall and a city view that keeps the focus high.', chips:['Espresso','Leather','Green','Gold']},
  {id:'bath', name:'Spa Bathroom', style:'Resort Minimal', color:'#5eead4', desc:'A freestanding tub, stone vanity and candlelight glow. Every day feels like a retreat.', chips:['Travertine','White','Teal','Candle']},
  {id:'lounge', name:'Neon Cinema Lounge', style:'Futuristic', color:'#c084fc', desc:'A private cinema with LED ribbons, recliners and a 4K wall for movie and gaming nights.', chips:['Black','Violet','Cyan','Velvet']}
];

/* Apps, code & games */
window.DEV = {
  apps: [{name:'RushEats', type:'Food delivery · Flutter', color:'#fb923c'},{name:'FitPulse', type:'Fitness tracker · React Native', color:'#84cc16'},{name:'PayLink', type:'Wallet & transfers · Flutter', color:'#38bdf8'}]
};

/* Game worlds */
window.WORLDS = [
  {id:'minecraft', name:'Minecraft', color:'#65a30d', blurb:'Custom servers, spawn builds, plugins, mini-games and survival economies.', can:['Server setup & optimisation','Spawn & lobby builds','Plugins, kits & economy','Mini-games (Bedwars, SkyWars)']},
  {id:'fivem', name:'FiveM', color:'#f43f5e', blurb:'Roleplay servers with polished UIs, scripts, jobs, maps and custom vehicles.', can:['ESX / QBCore servers','Lua scripts & NUI HUDs','MLO / map builds','Custom vehicles & jobs']},
  {id:'cobblemon', name:'Cobblemon', color:'#f59e0b', blurb:'Creature-collecting servers with regions, datapacks, spawns and quests.', can:['Server & modpack setup','Custom spawns & datapacks','Region & town builds','Quests, shops & ranks']},
  {id:'roblox', name:'Roblox', color:'#38bdf8', blurb:'Luau-scripted experiences — obbies, tycoons, simulators and polished UI.', can:['Luau scripting','Obby / tycoon / simulator','Maps & UI design','Monetisation systems']}
];

/* Game development projects shown under each world (title, description, reel type). Replace with real projects/videos. */
window.WORLD_WORKS = {
  minecraft: [
    ['Skyline Spawn City', 'Hand-built hub with shops, warps and a lit skyline for a survival network.', 'game'],
    ['Bedwars & SkyWars Minigames', 'Lobby, queue and arena setup with kits, shops and win effects.', 'game'],
    ['Economy & Ranks Plugin Setup', 'Server economy, player shops, ranks and crates configured and tuned.', 'code']
  ],
  roblox: [
    ['Sky Obby — 50 Stages', 'Checkpoint obby with moving hazards, speed pads and a shop of trails.', 'game'],
    ['Tycoon Starter Kit', 'Droppers, upgrades, rebirths and gamepass hooks in clean Luau.', 'code'],
    ['Simulator UI Pack', 'Animated HUD, inventory and pet menus built for mobile and PC.', 'phone']
  ],
  fivem: [
    ['Roleplay HUD (NUI)', 'Speedometer, needs, job and cash HUD with a custom NUI front end.', 'phone'],
    ['Police & EMS Job Scripts', 'Duty, dispatch, evidence and billing flows for ESX / QBCore.', 'code'],
    ['Car Dealer MLO & Vehicles', 'Showroom interior, test-drive spawn and a catalogue of custom vehicles.', 'room']
  ],
  cobblemon: [
    ['Region Server Build', 'A custom region with towns, routes and gyms laid out for exploration.', 'game'],
    ['Custom Spawns & Datapack', 'Biome-based spawn tables, rarity tuning and event spawns.', 'code'],
    ['Quests, Shops & Ranks', 'Progression system with quest chains, shops and rank rewards.', 'phone']
  ]
};
window.OTHER_GAMES = [
  {name:'Neon Runner', desc:'Playable endless runner — try it live in the Apps & Games portfolio.', href:'../dev/index.html#game', type:'game', color:'#46e6ff'},
  {name:'Mobile Arcade Game', desc:'Tap-to-play arcade prototype with juicy effects and leaderboards.', href:'', type:'phone', color:'#ff4fa3'},
  {name:'3D Platformer Prototype', desc:'Third-person platformer with checkpoints, collectibles and camera polish.', href:'', type:'game', color:'#a3e635'},
  {name:'AI Game Trailer', desc:'Cinematic AI-generated trailer and launch teaser for a game or server.', href:'', type:'ai', color:'#8b5cf6'}
];

/* ===================== HOME PAGE CONTENT ===================== */
/* Screenshot shown on every project card (assets/shots/<key>.webp). Set per item below. */
window.SERVICES = [
  ['Web Design', 'Clean, modern layouts built around one clear action — call, buy or book.', 'web/index.html'],
  ['WordPress & Elementor', 'Business sites, WooCommerce stores and real-estate sites your team can edit.', 'web/index.html#grid'],
  ['Wix & Framer', 'New Wix / Framer sites, redesigns and fixes for layouts that broke.', 'web/site.html?id=lumen'],
  ['Shopify Stores', 'Fast, premium stores with clean product pages and a smooth checkout.', 'web/site.html?id=kicks'],
  ['Shopify Liquid Code', 'Custom sections, product cards, cart drawers and theme speed fixes.', 'dev/index.html#liquid'],
  ['Landing Pages', 'High-converting pages for ads, launches and single products.', 'web/index.html'],
  ['3D Animation Websites', 'Real-time 3D sites that make a brand impossible to forget.', 'web/anim3d.html'],
  ['Interior Design (3D)', 'Rooms designed and presented as walkable 3D showrooms.', 'interiors/index.html'],
  ['Mobile Apps', 'Cross-platform apps in Flutter and React Native.', 'dev/index.html#apps'],
  ['Vibe-Coded App Rescue', 'Base44, Replit and Lovable apps fixed, secured and shipped.', '#contact'],
  ['AI Automation (n8n)', 'Workflows that do the busywork — Shopify, CRM, sheets and email.', '#contact'],
  ['AI Chatbots & WhatsApp Bots', 'Assistants that answer customers and qualify leads 24/7.', '#contact'],
  ['AI Voice Receptionists', 'Vapi voice agents that answer calls and book appointments.', '#contact'],
  ['CRM & Booking Setup', 'Calendly, Notion and GoHighLevel connected so nothing slips.', '#contact'],
  ['Roblox Development', 'Luau scripting, obbies, tycoons, simulators and UI.', 'worlds/index.html#roblox'],
  ['FiveM Development', 'ESX / QBCore scripts, HUDs, jobs, maps and vehicles.', 'worlds/index.html#fivem'],
  ['Minecraft & Cobblemon', 'Servers, plugins, datapacks, spawns and custom builds.', 'worlds/index.html#minecraft'],
  ['AI Video & Ads', 'Product ads, trailers and cinematic reels made with AI.', '#ai'],
  ['Restaurant Menu Design', 'Menus and QR menus that make food look as good as it tastes.', '#contact']
];

/* Tools — edit freely */
window.TOOLS = {
  'Websites': ['WordPress', 'Elementor', 'WooCommerce', 'Wix', 'Framer', 'Shopify', 'Liquid', 'HTML', 'CSS', 'JavaScript', 'Three.js', 'Cloudflare'],
  'Apps': ['Flutter', 'React Native', 'Base44', 'Replit', 'Lovable', 'Firebase', 'Supabase'],
  'AI & Automation': ['n8n', 'Make', 'Zapier', 'OpenAI', 'Claude', 'Vapi', 'GoHighLevel', 'Calendly', 'Notion', 'WhatsApp API'],
  'Games': ['Roblox Studio', 'Luau', 'FiveM', 'Lua', 'QBCore', 'ESX', 'Minecraft', 'Cobblemon'],
  'Video & Design': ['Clipchamp', 'AI video tools', 'Canva', 'Figma']
};

/* REAL client reviews only — copied from Fiverr. Truncated ones end with "…".
   (One pasted review was left out because it names a different freelancer.) */
window.REVIEWS = [
  {"name":"toddshoemaker99","country":"United States","stars":5,"when":"1 month ago","price":"$400-$600","duration":"4 months","text":"Austin did an outstanding job developing an AI system for our business using n8n technology, and I couldn’t be more impressed with the results. From start to finish, his technical expertise was matched only by his dedication to getting every single detail right. Rather than rushing through the build,…","source":"Fiverr"},
  {"name":"chriscalderonn","country":"United States","stars":5,"when":"2 months ago","price":"$50","duration":"2 days","text":"Excellent work. The n8n workflow was completed exactly as requested, tested properly, and delivered quickly. Very satisfied with the service.","source":"Fiverr"},
  {"name":"menamolaye","country":"Guinea-Bissau","stars":5,"when":"2 months ago","price":"$200-$400","duration":"5 days","text":"Thank you very much for your excellent service. I truly appreciate your professionalism, kindness, and the great way you handled everything. I was especially impressed by your accuracy, attention to detail, and commitment to providing a high-quality service. It was a pleasure working with you, and I…","source":"Fiverr"},
  {"name":"ndrcreate","country":"United States","stars":5,"when":"2 months ago","price":"$200-$400","duration":"6 weeks","text":"Excellent work from start to finish! The seller understood exactly what I needed, communicated clearly, and paid close attention to every detail. The final result exceeded my expectations, and the delivery was right on time. I would definitely recommend their services and look forward to working with them again.","source":"Fiverr"},
  {"name":"justinkalley","country":"United States","stars":5,"when":"1 month ago","price":"$50","duration":"3 days","text":"Great work highly recommended.","source":"Fiverr"},
  {"name":"davidkelllyy","country":"United States","stars":5,"when":"1 month ago","price":"$50","duration":"1 day","text":"Work is great thankx I will definitely come back for more.","source":"Fiverr"},
  {"name":"marvelamasonn","country":"United States","stars":5,"when":"1 month ago","price":"$50","duration":"2 days","text":"Great work! He is a good and professional seller","source":"Fiverr"},
  {"name":"paulinamariap","country":"United Kingdom","stars":5,"when":"1 month ago","price":"$50","duration":"3 days","text":"Highly recommended, Great effort!","source":"Fiverr"},
  {"name":"elkanahremodel","country":"United States","stars":5,"when":"1 month ago","price":"$100-$200","duration":"9 days","text":"exceeded my expectations. 100% satisfaction","source":"Fiverr"},
  {"name":"elkanahremodel","country":"United States","stars":5,"when":"1 month ago","price":"$100-$200","duration":"9 days","text":"the best independent consultant i have ever worked with. I recommend him 10000%%%%","source":"Fiverr"},
  {"name":"duncanfairchild","country":"United States","stars":5,"when":"1 month ago","price":"$50","duration":"1 day","text":"He delivered what I want he is a great choice in N8n automation","source":"Fiverr"},
  {"name":"elliotlangley","country":"United States","stars":5,"when":"1 month ago","price":"$50","duration":"1 day","text":"Excellent work highly recommended will definitely work again","source":"Fiverr"},
  {"name":"elliotcullenn","country":"United States","stars":5,"when":"1 month ago","price":"$50","duration":"3 days","text":"Great work I am very satisfied","source":"Fiverr"},
  {"name":"elkanahremodel","country":"United States","stars":5,"when":"1 month ago","price":"$200-$400","duration":"7 weeks","text":"100% a subject matter expert","source":"Fiverr"},
  {"name":"elkanahremodel","country":"United States","stars":5,"when":"1 month ago","price":"$200-$400","duration":"7 weeks","text":"excellent communicator","source":"Fiverr"},
  {"name":"randalschenck","country":"United States","stars":5,"when":"1 month ago","price":"$50","duration":"1 day","text":"Best work I m satisfied with the final delivery.","source":"Fiverr"},
  {"name":"ticbmc","country":"United States","stars":5,"when":"2 months ago","price":"$50-$100","duration":"4 days","text":"Did exactly what I ask of him","source":"Fiverr"},
  {"name":"nataliebriggss","country":"France","stars":5,"when":"2 months ago","price":"$50","duration":"1 day","text":"Very well done!!!","source":"Fiverr"},
  {"name":"darlenemarzouk","country":"United States","stars":5,"when":"2 months ago","price":"$50","duration":"1 day","text":"Great work definitely recommended he is N8n expert.","source":"Fiverr"},
  {"name":"sarahhdonnelly","country":"United Kingdom","stars":5,"when":"2 months ago","price":"$50","duration":"2 days","text":"He is N8n specialist.he done exact as I want I m very satisfied will definitely work again.","source":"Fiverr"},
  {"name":"reubenmoalir","country":"United States","stars":5,"when":"2 months ago","price":"$200-$400","duration":"12 days","text":"They are understanding and adjust to your needs","source":"Fiverr"},
  {"name":"elizabethalva12","country":"United States","stars":5,"when":"2 months ago","price":"$50","duration":"2 days","text":"He is a gem in n8n automation.very responsive and fast","source":"Fiverr"},
  {"name":"ticbmc","country":"United States","stars":5,"when":"2 months ago","price":"$50-$100","duration":"3 days","text":"Understood exactly what i needed","source":"Fiverr"},
  {"name":"sherryboatman","country":"United States","stars":5,"when":"2 months ago","price":"$50","duration":"2 days","text":"Perfect delivery I m very happy with the final delivery","source":"Fiverr"},
  {"name":"kayjack569","country":"Italy","stars":5,"when":"2 months ago","price":"$200-$400","duration":"2 months","text":"Great job, polite and fast. Suggested +++++","source":"Fiverr"},
  {"name":"chloemitchel1","country":"United States","stars":5,"when":"2 months ago","price":"$50","duration":"1 day","text":"High quality work. Very impressive. Recommended!!!","source":"Fiverr"},
  {"name":"ericwoodardd","country":"United States","stars":5,"when":"2 months ago","price":"$50","duration":"1 day","text":"He is a great choice for automation I love the work he delivered he is just perfect.","source":"Fiverr"},
  {"name":"brandonsorr","country":"United States","stars":5,"when":"2 months ago","price":"$50","duration":"2 days","text":"Great work highly recommended!","source":"Fiverr"},
  {"name":"ticbmc","country":"United States","stars":4.7,"when":"2 months ago","price":"$100-$200","duration":"12 days","text":"Everything ok","source":"Fiverr"}
];

window.FAQ = [
  ['How long does a project take?', 'It depends on the size. You get a clear timeline before any work starts, and something working to look at early.'],
  ['Do you work with clients outside Nigeria?', 'Yes. I am based in Lagos and work remotely with clients worldwide.'],
  ['How do I pay?', 'Through Fiverr or Upwork for full buyer protection, or directly if we agree on it.'],
  ['Can you fix a site or app someone else built?', 'Yes — WordPress, Wix, Shopify, Framer and vibe-coded apps (Base44, Replit, Lovable).'],
  ['Will I be able to update my site myself?', 'Yes. I build on platforms you can edit, and hand over with a short walkthrough.'],
  ['Do you offer support after launch?', 'Yes. Tell me what you need and we agree on ongoing help.']
];

/* ===================== AGENCY ===================== */
/* Only add real freelancers who agreed to be listed. */
window.AGENCY = {
  name: 'AllExpert Studio',
  tagline: 'An agency of vetted freelancers',
  lines: [
    ['Web & E-commerce', 'WordPress, Wix, Framer and Shopify sites and stores, plus Liquid code and landing pages.'],
    ['Game Development', 'Roblox, FiveM, Minecraft and Cobblemon — scripts, servers, maps and full games.'],
    ['AI & Automation', 'n8n workflows, AI chatbots, WhatsApp bots, voice receptionists and CRM setup.'],
    ['Design, 3D & Video', 'Interior visualisation, 3D animation sites, menus and AI video ads.']
  ],
  roster: [
    {name: 'Austin K.', role: 'Founder · Web, Game & AI Developer', country: 'Nigeria', photo: '../assets/austin.png', verified: true,
     bio: 'Builds WordPress, Wix and Shopify sites, 3D interior showrooms, mobile apps, Roblox / FiveM / Minecraft / Cobblemon projects and AI video.',
     skills: ['WordPress', 'Shopify', 'Wix', 'Roblox', 'FiveM', 'Minecraft', 'n8n', 'AI video'], portfolio: '../index.html'}
  ]
};

/* ===================== GAMES I BUILT ===================== */
window.GAMES = [
  {name:"Santa's Gift Catch", desc:'Catch gifts, dodge coal, beat your best.', href:'games/index.html#gift', img:'game-gift', tag:'Arcade'},
  {name:'Tower Stack', desc:'One tap timing game. How high can you go?', href:'games/index.html#tower', img:'game-tower', tag:'Timing'},
  {name:'Block Builder', desc:'A Minecraft-style 3D world you can build in.', href:'games/index.html#builder', img:'game-builder', tag:'3D sandbox'},
  {name:'Neon Runner', desc:'Endless runner. Jump the spikes.', href:'dev/index.html#game', img:'dev-game', tag:'Runner'}
];
