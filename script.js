{
/* ======================================================================
   EDIT YOUR DETAILS HERE
   Empty strings are hidden from the page.
   ====================================================================== */
const CONTACT = {
  email: 'srongkosal@gmail.com',
  phone: '',            // e.g. '+855 88 977 9331' (shown publicly if filled)
  telegram: '',         // Telegram username without @
  linkedin: '',         // full LinkedIn profile URL
  github: 'srongkosal-dev',
  location: 'Phnom Penh, Cambodia',
  cv: ''                // e.g. 'assets/Srong_Kosal_CV.pdf' to show a Download CV button
};

/* Set public: true after you make a repository public on GitHub.
   image: a real screenshot in assets/; otherwise a drawn preview (shot) is used. */
const PROJECTS = [
  {
    name: 'MiniMart POS',
    kind: 'Point of sale for grocery shops and mini-marts',
    year: '2026',
    repo: 'https://github.com/srongkosal-dev/MiniMart', public: false,
    summary: 'A responsive point of sale and store management system with Bakong KHQR payments, made for the way small shops in Cambodia sell.',
    points: [
      'Dynamic KHQR checkout with payment verify, retry and cancel',
      'Admin, manager and cashier roles with different access',
      'Products, suppliers, purchases, inventory and sales reports',
      'Idempotent checkout and 17 feature tests, so a retried request never sells twice'
    ],
    tags: ['Laravel 12', 'React', 'Vite', 'MariaDB', 'KHQR'],
    filters: ['Laravel', 'React'],
    shot: 'pos', url: 'minimart.local/pos'
  },
  {
    name: 'KHMER SPOT SHOP',
    kind: 'Football e-commerce store for Cambodia',
    year: '2026',
    repo: 'https://github.com/srongkosal-dev/Ecommerce', public: false,
    summary: 'A complete online football shop with a customer storefront and an admin panel, so the owner can run the store without touching code.',
    points: [
      'Catalogue with multi-select filters, live search, sorting and paging',
      'Stock per size, shopping bag, discount codes and checkout with delivery zones',
      'Customer accounts with order tracking, wishlist and reviews',
      'Admin panel for products, coupons, banners, orders and store settings'
    ],
    tags: ['Laravel 12', 'PHP', 'Blade', 'JavaScript', 'SQLite'],
    filters: ['Laravel'],
    image: 'assets/spotshop.jpg', url: 'khmerspotshop.local/shop'
  },
  {
    name: 'PharmaSys',
    kind: 'Pharmacy management system in Khmer',
    year: '2026',
    repo: 'https://github.com/srongkosal-dev/Pharmacy', public: false,
    summary: 'A pharmacy system with a Khmer-language interface and separate dashboards for each role in the shop.',
    points: [
      'Dashboards for admin, manager, pharmacist and cashier',
      'JWT sign-in with bcrypt-hashed passwords',
      'Medicine catalogue, checkout and invoice lookup',
      'Low-stock alerts from the inventory'
    ],
    tags: ['Node.js', 'Express', 'SQL Server', 'JWT', 'JavaScript'],
    filters: ['Node.js'],
    shot: 'ph', url: 'pharmasys.local/dashboard'
  }
];

const MORE = [
  { name: 'MobileNote', text: 'A notes app for phones, built with Flutter.', tech: 'Flutter', link: 'https://github.com/srongkosal/MobileNote' },
  { name: 'First mobile app', text: 'My first Flutter and Dart app: widgets, layout and navigation.', tech: 'Flutter · Dart', link: 'https://github.com/srongkosal/First_mobile' },
  { name: 'Phone shop', text: 'An online phone shop built with Java Spring Boot and Maven.', tech: 'Java · Spring Boot', link: '' }
];

const WAYS = [
  { t: 'Built for local businesses', d: 'Bakong KHQR payments, Khmer-language screens, and roles that match how shops really work.' },
  { t: 'Safe with data', d: 'Hashed passwords, role checks on the server, and secrets kept out of Git.' },
  { t: 'Reliable when things fail', d: 'Idempotent checkout and stock checks, so a network error never sells twice.' },
  { t: 'Tested and documented', d: 'Feature tests for the important flows, plus ER diagrams and clear READMEs.' }
];

/* Devicon logos (MIT) from jsDelivr */
const DEV = 'https://cdn.jsdelivr.net/npm/devicon@2.16.0/icons/';
const LOGOS = [
  ['PHP', 'php/php-original.svg'], ['Laravel', 'laravel/laravel-original.svg'], ['React', 'react/react-original.svg'],
  ['JavaScript', 'javascript/javascript-original.svg'], ['Node.js', 'nodejs/nodejs-original.svg'], ['Express', 'express/express-original.svg'],
  ['MySQL', 'mysql/mysql-original.svg'], ['SQL Server', 'microsoftsqlserver/microsoftsqlserver-original.svg'], ['Tailwind CSS', 'tailwindcss/tailwindcss-original.svg'],
  ['Git', 'git/git-original.svg'], ['Flutter', 'flutter/flutter-original.svg'], ['Java', 'java/java-original.svg']
];

const SKILLS = [
  { group: 'Front end', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap', 'Vite'] },
  { group: 'Back end', items: ['PHP', 'Laravel', 'Node.js', 'Express', 'REST APIs', 'JWT', 'Role-based access'] },
  { group: 'Databases', items: ['MySQL', 'MariaDB', 'SQL Server', 'SQLite', 'Oracle', 'ER diagrams'] },
  { group: 'Testing and tools', items: ['PHPUnit feature tests', 'Manual testing', 'Git and GitHub', 'Composer', 'npm', 'XAMPP'] },
  { group: 'For Cambodian businesses', items: ['Bakong KHQR payments', 'Khmer-language interfaces', 'Point-of-sale workflows', 'Online stores'] },
  { group: 'Also', items: ['Java', 'C/C++', 'Python', 'Flutter (Dart)', 'Khmer (native)', 'English'] }
];

const EDUCATION = [
  { when: 'Now · Year 4', title: 'Bachelor of Software Development', where: 'Norton University, Phnom Penh', note: 'Currently studying' },
  { when: '2022', title: 'High School Diploma', where: 'Srey Santhor High School, Kampong Cham', note: '' }
];

/* ====================================================================== */

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const ICON = {
  github: '<path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/>',
  mail: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Zm.8 2v.3l8.2 5.4 8.2-5.4V7Zm16.4 2.7-7.65 5.04a1 1 0 0 1-1.1 0L3.8 9.7V17h16.4Z"/>',
  telegram: '<path d="M21.9 4.3 18.7 19.4c-.24 1.07-.87 1.33-1.77.83l-4.88-3.6-2.36 2.27c-.26.26-.48.48-.98.48l.35-4.97 9.04-8.17c.39-.35-.09-.54-.61-.2L6.32 13.07l-4.8-1.5c-1.04-.33-1.06-1.04.22-1.54L20.5 2.8c.87-.32 1.63.2 1.4 1.5Z"/>',
  linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4v11H3Zm6.5 0h3.83v1.5h.06c.53-1 1.84-2.06 3.8-2.06 4.06 0 4.81 2.67 4.81 6.14v6.42h-4v-5.69c0-1.36-.03-3.1-1.89-3.1-1.89 0-2.18 1.48-2.18 3v5.79h-4Z"/>',
  phone: '<path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z"/>',
  pin: '<path d="M12 2a7 7 0 0 1 7 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 0 1 7-7Zm0 4.5A2.5 2.5 0 1 0 12 11.5 2.5 2.5 0 0 0 12 6.5Z"/>',
  arrow: '<path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  check: '<path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>'
};
const svg = (n, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="currentColor" aria-hidden="true">${ICON[n]}</svg>`;

/* Seeded random: the QR pattern looks the same on every visit */
let seed = 7;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function qr() {
  const n = 21, out = [];
  const finder = (r, c) => {
    for (const [fr, fc] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
      const y = r - fr, x = c - fc;
      if (y >= 0 && y < 7 && x >= 0 && x < 7) return (y === 0 || y === 6 || x === 0 || x === 6 || (y > 1 && y < 5 && x > 1 && x < 5)) ? 1 : 0;
    }
    return -1;
  };
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
    const f = finder(r, c);
    out.push((f === -1 ? rnd() > 0.5 : f === 1) ? '<i></i>' : '<i class="o"></i>');
  }
  return out.join('');
}

/* Drawn previews for apps that need a login to screenshot */
const SHOTS = {
  pos: () => `
    <div class="app">
      <div class="app-side"><b>MM</b><i class="on"></i><i></i><i></i><i></i><i></i></div>
      <div class="app-main">
        <div class="app-top"><b>Checkout</b><span>Cashier · Counter 1</span></div>
        <div class="pos">
          <div class="cart">
            <p><span>Jasmine rice 5 kg</span><em>1</em><b>$6.50</b></p>
            <p><span>Fresh milk 1 L</span><em>2</em><b>$3.00</b></p>
            <p><span>Instant noodles</span><em>5</em><b>$1.75</b></p>
            <p><span>Drinking water 1.5 L</span><em>6</em><b>$1.50</b></p>
            <p class="tot"><span>Total</span><em></em><b>$12.75</b></p>
          </div>
          <div class="khqr"><div class="kh">KHQR</div><div class="qr">${qr()}</div><b>$12.75</b><small>Waiting for Bakong…</small></div>
        </div>
      </div>
    </div>`,
  ph: () => `
    <div class="app">
      <div class="app-side green"><b>Rx</b><i class="on"></i><i></i><i></i><i></i><i></i></div>
      <div class="app-main">
        <div class="app-top"><b lang="km">ផ្ទាំងគ្រប់គ្រង</b><span>Pharmacist</span></div>
        <div class="tiles"><p><small>Sales today</small><b>$412.50</b></p><p><small>Invoices</small><b>38</b></p><p class="warn"><small>Low stock</small><b>4</b></p></div>
        <div class="rows">
          ${[['Paracetamol 500 mg', '240', 0], ['Amoxicillin 250 mg', '8', 1], ['Vitamin C 1000 mg', '96', 0], ['ORS sachet', '5', 1]]
            .map(([n, q, low]) => `<p><span>${n}</span><span>${q}</span><em class="${low ? 'low' : 'ok'}">${low ? 'Low' : 'OK'}</em></p>`).join('')}
        </div>
      </div>
    </div>`
};

/* ---------- About: how I work ---------- */
$('#ways').innerHTML = WAYS.map(w => `<li><span class="tick">${svg('check', 16)}</span><div><b>${esc(w.t)}</b><p>${esc(w.d)}</p></div></li>`).join('');

/* ---------- Projects ---------- */
const FILTERS = ['All', 'Laravel', 'React', 'Node.js'];
let current = 'All';

function media(p) {
  const body = p.image
    ? `<img src="${esc(p.image)}" alt="Screenshot of ${esc(p.name)}" loading="lazy" width="1200" height="750">`
    : SHOTS[p.shot]();
  return `<div class="frame"><div class="chrome"><i></i><i></i><i></i><span>${esc(p.url)}</span></div><div class="screen">${body}</div></div>`;
}

function renderProjects() {
  const list = PROJECTS.filter(p => current === 'All' || p.filters.includes(current));
  $('#projectList').innerHTML = list.map(p => `
    <article class="card">
      ${media(p)}
      <div class="card-body">
        <div class="card-title"><h3>${esc(p.name)}</h3><span class="year">${esc(p.year)}</span></div>
        <p class="kind">${esc(p.kind)}</p>
        <p>${esc(p.summary)}</p>
        <ul class="hl">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <ul class="tags" aria-label="Technologies">${p.tags.map(t => `<li>${esc(t)}</li>`).join('')}</ul>
        ${p.public
          ? `<a class="link" href="${esc(p.repo)}" target="_blank" rel="noopener">${svg('github', 18)} View code ${svg('arrow', 16)}</a>`
          : `<a class="link" href="#contact">Private repo · ask me for a demo ${svg('arrow', 16)}</a>`}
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
  <li>${m.link ? `<a href="${esc(m.link)}" target="_blank" rel="noopener">` : '<div>'}
    <b>${esc(m.name)}</b><p>${esc(m.text)}</p><small>${esc(m.tech)}${m.link ? ' · GitHub ↗' : ''}</small>
  ${m.link ? '</a>' : '</div>'}</li>`).join('');

/* ---------- Skills ---------- */
$('#logos').innerHTML = LOGOS.map(([n, f]) => `<li><img src="${DEV}${f}" alt="" width="34" height="34" loading="lazy" onerror="this.remove()"><span>${esc(n)}</span></li>`).join('');
$('#skillGrid').innerHTML = SKILLS.map(s => `
  <div class="sgroup"><h3>${esc(s.group)}</h3><ul class="tags">${s.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div>`).join('');

/* ---------- Education ---------- */
$('#timeline').innerHTML = EDUCATION.map(e => `
  <li><span class="when">${esc(e.when)}</span><div><b>${esc(e.title)}</b><p>${esc(e.where)}</p>${e.note ? `<small>${esc(e.note)}</small>` : ''}</div></li>`).join('');

/* ---------- Contact and socials ---------- */
const links = [];
if (CONTACT.email) links.push({ k: 'mail', label: 'Email', value: CONTACT.email, href: 'mailto:' + CONTACT.email, copy: CONTACT.email });
if (CONTACT.phone) links.push({ k: 'phone', label: 'Phone', value: CONTACT.phone, href: 'tel:' + CONTACT.phone.replace(/\s/g, ''), copy: CONTACT.phone });
if (CONTACT.telegram) links.push({ k: 'telegram', label: 'Telegram', value: '@' + CONTACT.telegram, href: 'https://t.me/' + CONTACT.telegram });
if (CONTACT.linkedin) links.push({ k: 'linkedin', label: 'LinkedIn', value: CONTACT.linkedin.replace(/^https?:\/\/(www\.)?/, ''), href: CONTACT.linkedin });
links.push({ k: 'github', label: 'GitHub', value: 'github.com/' + CONTACT.github, href: 'https://github.com/' + CONTACT.github });

const ext = h => h.startsWith('http') ? ' target="_blank" rel="noopener"' : '';
$('#socials').innerHTML = links.map(l => `<li><a href="${esc(l.href)}"${ext(l.href)} aria-label="${esc(l.label)}" title="${esc(l.label)}">${svg(l.k)}</a></li>`).join('');

if (CONTACT.email) {
  $('#contactMain').innerHTML = `<a class="btn primary big" href="mailto:${esc(CONTACT.email)}">${svg('mail')} ${esc(CONTACT.email)}</a>
    <button class="btn ghost" type="button" id="copyEmail">Copy email</button>`;
}
$('#contactList').innerHTML = links.filter(l => l.k !== 'mail').map(l => `
  <li><span class="ic">${svg(l.k)}</span><div><small>${esc(l.label)}</small><a href="${esc(l.href)}"${ext(l.href)}>${esc(l.value)}</a></div></li>`).join('')
  + `<li><span class="ic">${svg('pin')}</span><div><small>Location</small><span>${esc(CONTACT.location)}</span></div></li>`;

document.addEventListener('click', async e => {
  if (!e.target.closest('#copyEmail')) return;
  try { await navigator.clipboard.writeText(CONTACT.email); $('#copied').textContent = 'Email copied: ' + CONTACT.email; }
  catch { $('#copied').textContent = 'Copy did not work here. Email: ' + CONTACT.email; }
});

if (CONTACT.cv) { const b = $('#cvBtn'); b.href = CONTACT.cv; b.hidden = false; }

/* ---------- Highlight the section in view ---------- */
const navLinks = [...document.querySelectorAll('.toc a, .topnav a')];
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
  });
}, { rootMargin: '-35% 0px -60% 0px' });
document.querySelectorAll('main section[id]').forEach(s => spy.observe(s));

/* ---------- Soft light that follows the mouse (desktop only) ---------- */
const glow = $('.glow');
if (matchMedia('(pointer:fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  addEventListener('pointermove', e => { glow.style.setProperty('--x', e.clientX + 'px'); glow.style.setProperty('--y', e.clientY + 'px'); }, { passive: true });
} else glow.remove();

$('#year').textContent = new Date().getFullYear();
}
