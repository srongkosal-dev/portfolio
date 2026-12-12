{
/* ======================================================================
   EDIT YOUR DETAILS HERE
   Fill in the empty strings. Empty items are hidden from the page.
   ====================================================================== */
const CONTACT = {
  email: '',            // e.g. 'yourname@gmail.com'
  phone: '',            // e.g. '+855 12 345 678'
  telegram: '',         // your Telegram username without @
  linkedin: '',         // full LinkedIn profile URL
  github: 'srongkosal-dev',
  location: 'Phnom Penh, Cambodia'
};

/* Set public: true after you make a repository public on GitHub. */
const PROJECTS = [
  {
    name: 'PagePilot',
    kind: 'Multi-account Facebook Reels publisher',
    repo: 'https://github.com/srongkosal-dev/PagePilot', public: false,
    summary: 'One dashboard to manage several Facebook accounts and 30+ Pages and publish Reels to them on a schedule through the official Meta Graph API.',
    points: [
      'Connects several Facebook accounts with OAuth and syncs their Pages',
      'Chunked, resumable video uploads with duplicate detection',
      'Publishing queue with 5 workers, per-Page locks and retries with backoff',
      'Scheduler calendar (month, week, day) and a full history of every attempt',
      'Docker deployment: nginx, PHP-FPM, MySQL 8.4, Redis, queue workers'
    ],
    tags: ['Laravel 13', 'PHP 8.3', 'React 19', 'TypeScript', 'Tailwind CSS', 'MySQL', 'Redis', 'Docker'],
    filters: ['Laravel', 'React'],
    shot: 'cal'
  },
  {
    name: 'KHMER SPOT SHOP',
    kind: 'Football e-commerce store for Cambodia',
    repo: 'https://github.com/srongkosal-dev/Ecommerce', public: false,
    summary: 'A complete online football shop with a customer storefront and an admin panel, so the owner can run the store without touching code.',
    points: [
      'Catalogue with multi-select filters, live search suggestions, sorting and paging',
      'Product pages with photo gallery, size buttons and stock per size',
      'Slide-out shopping bag, discount codes, checkout with delivery zones, and order tracking',
      'Customer accounts with order history, cancelling, wishlist and reviews',
      'Admin panel for products, brands, teams, coupons, banners, orders and store settings',
      'Feature tests for checkout, coupons, stock per size, free delivery and admin access'
    ],
    tags: ['Laravel 12', 'PHP', 'Blade', 'JavaScript', 'CSS', 'Vite', 'SQLite'],
    filters: ['Laravel'],
    shot: 'shop'
  },
  {
    name: 'MiniMart POS',
    kind: 'Point of sale for grocery shops and mini-marts',
    repo: 'https://github.com/srongkosal-dev/MiniMart', public: false,
    summary: 'A responsive point of sale and store management system with Bakong KHQR payments, made for the way small shops in Cambodia sell.',
    points: [
      'Dynamic KHQR checkout with payment verify, retry and cancel',
      'Admin, manager and cashier roles with different access',
      'Products, suppliers, purchases, inventory adjustments and stock history',
      'Sales reports by date range, and voided sales',
      'Idempotency keys on checkout, so a retried request never charges twice',
      '12-table MariaDB schema, documented with an ER diagram, plus feature tests'
    ],
    tags: ['Laravel 12', 'React', 'Vite', 'Axios', 'MariaDB', 'KHQR'],
    filters: ['Laravel', 'React'],
    shot: 'pos'
  },
  {
    name: 'PharmaSys',
    kind: 'Pharmacy management system in Khmer',
    repo: 'https://github.com/srongkosal-dev/Pharmacy', public: false,
    summary: 'A pharmacy system with a Khmer-language interface and separate dashboards for each role in the shop.',
    points: [
      'Dashboards for admin, manager, pharmacist and cashier',
      'JWT sign-in with bcrypt-hashed passwords',
      'Medicine catalogue, checkout and invoice lookup',
      'Low-stock alerts from the inventory'
    ],
    tags: ['Node.js', 'Express', 'SQL Server', 'JWT', 'JavaScript', 'HTML/CSS'],
    filters: ['Node.js'],
    shot: 'ph'
  },
  {
    name: 'TikTok Content Manager',
    kind: 'Windows desktop app for video content teams',
    repo: 'https://github.com/srongkosal-dev/TikTokContentManager', public: false,
    summary: 'A desktop app for bulk video downloading and organising: it saves each video with its caption, hashtags and thumbnail in a searchable library.',
    points: [
      'Background download queue with pause, resume, cancel, retry and duplicate detection',
      'Pulls out the caption, emojis, hashtags, thumbnail and metadata for each video',
      'Video library with an in-app player, search, filters and sorting',
      '90+ automated tests, including a 300-item queue and restart recovery',
      'Shipped as a Windows .exe and installer with FFmpeg bundled and a built-in self-test'
    ],
    tags: ['Python', 'CustomTkinter', 'SQLite', 'yt-dlp', 'FFmpeg', 'pytest', 'PyInstaller'],
    filters: ['Python'],
    shot: 'dl'
  }
];

const MORE = [
  { name: 'MobileNote', text: 'A notes app for phones, built with Flutter.', link: 'https://github.com/srongkosal/MobileNote' },
  { name: 'First mobile app', text: 'My first Flutter and Dart app, where I learned widgets, layout and navigation.', link: 'https://github.com/srongkosal/First_mobile' },
  { name: 'Phone shop', text: 'An online phone shop built with Java Spring Boot and Maven.', link: '' }
];

const SKILLS = [
  { group: 'Back end', items: ['PHP 8', 'Laravel', 'Node.js', 'Express', 'Python', 'Java Spring Boot', 'REST APIs', 'Queues and schedulers'] },
  { group: 'Front end', items: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'Vite', 'Axios'] },
  { group: 'Databases', items: ['MySQL', 'MariaDB', 'SQL Server', 'SQLite', 'Redis', 'Database design and ER diagrams'] },
  { group: 'Security', items: ['OAuth', 'JWT', 'Password hashing', 'Role-based access', 'CSRF protection'] },
  { group: 'Tools and delivery', items: ['Git and GitHub', 'Docker', 'nginx', 'XAMPP', 'pytest', 'PyInstaller', 'Feature tests'] },
  { group: 'For Cambodian businesses', items: ['Bakong KHQR payments', 'Khmer-language interfaces', 'Point-of-sale workflows', 'Facebook Graph API'], local: true },
  { group: 'Mobile and desktop', items: ['Flutter', 'Dart', 'CustomTkinter desktop apps'] },
  { group: 'Languages', items: ['Khmer (native)', 'English'] }
];

/* ====================================================================== */

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Simple seeded random, so the QR pattern and barcode look the same on every visit */
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

function qrPattern() {
  const n = 17, cells = [];
  const finder = (r, c) => {
    for (const [fr, fc] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
      const y = r - fr, x = c - fc;
      if (y >= 0 && y < 7 && x >= 0 && x < 7) {
        const edge = y === 0 || y === 6 || x === 0 || x === 6;
        const core = y >= 2 && y <= 4 && x >= 2 && x <= 4;
        return edge || core ? 1 : 0;
      }
    }
    return -1;
  };
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const f = finder(r, c);
    const on = f === -1 ? rnd() > 0.52 : f === 1;
    cells.push(on ? '<i></i>' : '<i class="o"></i>');
  }
  return cells.join('');
}

const SHOTS = {
  cal: () => {
    const posts = { 1: ['09:00 Reel', ''], 2: ['12:30 Reel', 'g'], 4: ['18:00 Reel', 'r'], 5: ['09:00 Reel', ''], 8: ['20:00 Reel', 'g'], 9: ['12:30 Reel', ''], 11: ['09:00 Reel', 'r'], 12: ['18:00 Reel', ''], 15: ['12:30 Reel', 'g'], 16: ['09:00 Reel', ''], 18: ['20:00 Reel', 'r'], 19: ['09:00 Reel', 'g'] };
    let cells = '';
    for (let d = 1; d <= 21; d++) {
      const p = posts[d];
      cells += `<div>${d}${p ? `<em class="${p[1]}">${p[0]}</em>` : ''}</div>`;
    }
    return `<div class="bar"><i></i><i></i><i></i><span>PagePilot · Scheduler, week view</span></div><div class="scr cal">${cells}</div>`;
  },
  shop: () => `<div class="bar"><i></i><i></i><i></i><span>KHMER SPOT SHOP · Storefront</span></div>
    <div class="scr shop">
      <div class="sbanner"><b>New season kits</b><span>Free delivery in Phnom Penh over $50</span></div>
      <div class="sgrid-mini">
        ${[['Home jersey', '$24.00', 'Sale', '#E5323B'], ['Away jersey', '$22.00', 'New', '#3B98FF'], ['Training top', '$18.00', '', '#1f9d6b'], ['Goalkeeper kit', '$26.00', '2 left', '#f2a516']]
          .map(([n, p, b, c]) => `<div class="pcard"><div class="pimg" style="--c:${c}">${b ? `<em>${b}</em>` : ''}<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M13 6l-9 5 4 8 4-2v17h16V17l4 2 4-8-9-5c-1 3-4 5-7 5s-6-2-7-5z"/></svg></div><span>${n}</span><b>${p}</b></div>`).join('')}
      </div>
    </div>`,
  pos: () => `<div class="bar"><i></i><i></i><i></i><span>MiniMart POS · Checkout</span></div>
    <div class="scr pos">
      <div class="cart">
        <p><span>Jasmine rice 5 kg</span><b>$6.50</b></p>
        <p><span>Fresh milk 1 L ×2</span><b>$3.00</b></p>
        <p><span>Instant noodles ×5</span><b>$1.75</b></p>
        <p><span>Drinking water ×6</span><b>$1.50</b></p>
        <p class="tot"><span>Total</span><b>$12.75</b></p>
      </div>
      <div class="khqr"><div class="kh">KHQR</div><div class="qr">${qrPattern()}</div><b>$12.75</b></div>
    </div>`,
  ph: () => `<div class="bar"><i></i><i></i><i></i><span>PharmaSys · Pharmacist</span></div>
    <div class="scr ph" lang="km"><h4>ផ្ទាំងគ្រប់គ្រង</h4>
      <div class="rows">
        <p><span>Paracetamol 500 mg</span><span>240</span><span class="tag-ok">OK</span></p>
        <p><span>Amoxicillin 250 mg</span><span>8</span><span class="tag-low">Low</span></p>
        <p><span>Vitamin C 1000 mg</span><span>96</span><span class="tag-ok">OK</span></p>
        <p><span>ORS sachet</span><span>5</span><span class="tag-low">Low</span></p>
        <p><span>Cetirizine 10 mg</span><span>130</span><span class="tag-ok">OK</span></p>
      </div>
    </div>`,
  dl: () => `<div class="bar"><i></i><i></i><i></i><span>TikTok Content Manager · Downloads</span></div>
    <div class="scr dl">
      <div class="q">
        ${[['Video 1 of 300', 100], ['Video 2 of 300', 100], ['Video 3 of 300', 64], ['Video 4 of 300', 22], ['Video 5 of 300', 0]]
          .map(([t, p]) => `<p>${t}<span class="pb"><i style="width:${p}%"></i></span></p>`).join('')}
      </div>
      <div class="thumbs">${'<i></i>'.repeat(6)}</div>
    </div>`
};

/* ---------- render projects ---------- */
const FILTERS = ['All', 'Laravel', 'React', 'Node.js', 'Python'];
let current = 'All';

function renderProjects() {
  const list = PROJECTS.filter(p => current === 'All' || p.filters.includes(current));
  $('#projectList').innerHTML = list.map(p => `
    <article class="proj">
      <div class="shot${p.shot === 'dl' ? ' dark' : ''}" aria-hidden="true"><div class="win">${SHOTS[p.shot]()}</div></div>
      <div>
        <h3>${esc(p.name)}</h3>
        <p class="kind">${esc(p.kind)}</p>
        <p>${esc(p.summary)}</p>
        <ul class="hl">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <ul class="tags" aria-label="Technologies">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        ${p.public
          ? `<a class="plink" href="${esc(p.repo)}" target="_blank" rel="noopener">View code on GitHub</a>`
          : `<a class="plink" href="#contact">Ask me for a demo</a><p class="note">The code is in a private repository. I can share it or show a live demo in an interview.</p>`}
      </div>
    </article>`).join('');
  $('#empty').hidden = list.length > 0;
}

$('#filters').innerHTML = FILTERS.map(f => `<button type="button" data-f="${esc(f)}" aria-pressed="${f === current}">${esc(f)}</button>`).join('');
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  current = b.dataset.f;
  document.querySelectorAll('#filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  renderProjects();
});
renderProjects();

$('#moreList').innerHTML = MORE.map(m => `
  <li><b>${esc(m.name)}</b><p>${esc(m.text)}</p>${m.link ? `<a href="${esc(m.link)}" target="_blank" rel="noopener">View on GitHub</a>` : ''}</li>`).join('');

$('#skillGrid').innerHTML = SKILLS.map(s => `
  <div class="sgroup${s.local ? ' local' : ''}"><h3>${esc(s.group)}</h3>
  <ul class="tags">${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');

/* ---------- contact ---------- */
const contacts = [];
if (CONTACT.email) contacts.push({ label: 'Email', value: CONTACT.email, href: 'mailto:' + CONTACT.email, copy: CONTACT.email });
if (CONTACT.phone) contacts.push({ label: 'Phone', value: CONTACT.phone, href: 'tel:' + CONTACT.phone.replace(/\s/g, ''), copy: CONTACT.phone });
if (CONTACT.telegram) contacts.push({ label: 'Telegram', value: '@' + CONTACT.telegram, href: 'https://t.me/' + CONTACT.telegram });
if (CONTACT.linkedin) contacts.push({ label: 'LinkedIn', value: CONTACT.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: CONTACT.linkedin });
contacts.push({ label: 'GitHub', value: 'github.com/' + CONTACT.github, href: 'https://github.com/' + CONTACT.github });
contacts.push({ label: 'Location', value: CONTACT.location });

$('#contactList').innerHTML = contacts.map((c, i) => `
  <li><small>${esc(c.label)}</small>
    ${c.href ? `<a href="${esc(c.href)}"${c.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${esc(c.value)}</a>` : `<span class="v">${esc(c.value)}</span>`}
    ${c.copy ? `<button type="button" data-i="${i}">Copy</button>` : ''}
  </li>`).join('');

$('#contactList').addEventListener('click', async e => {
  const b = e.target.closest('button[data-i]');
  if (!b) return;
  const c = contacts[+b.dataset.i];
  try { await navigator.clipboard.writeText(c.copy); $('#copied').textContent = `${c.label} copied: ${c.copy}`; }
  catch { $('#copied').textContent = `Copy didn't work here. ${c.label}: ${c.copy}`; }
});

/* ---------- badge barcode ---------- */
seed = 2026;
$('#barcode').innerHTML = Array.from({ length: 46 }, () => `<i style="width:${1 + Math.floor(rnd() * 3)}px"></i>`).join('');

/* ---------- mobile menu ---------- */
const menuBtn = $('#menuBtn'), links = $('#links');
menuBtn.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Close' : 'Menu';
});
links.addEventListener('click', e => {
  if (e.target.closest('a')) { links.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false); menuBtn.textContent = 'Menu'; }
});

/* ---------- save CV as PDF (browser print) ---------- */
const printBtn = $('#printCv');
let framed = false;
try { framed = window.self !== window.top; } catch { framed = true; }
if (framed) printBtn.hidden = true;
else printBtn.addEventListener('click', () => window.print());

$('#year').textContent = new Date().getFullYear();
}
