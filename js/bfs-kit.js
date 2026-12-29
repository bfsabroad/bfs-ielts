/* আইকন, টাওয়ারের আঁকা আর মাউসের পেছনের ছোট আইকন (মূল সাইট bfsabroad.com থেকে নেওয়া) */
const ICONS = {
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>', doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>', home: '<path d="m3 11 9-7 9 7v9H3z"/><path d="M9 20v-6h6v6"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5M22 9v6"/>', family: '<circle cx="8" cy="7" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-4 2.5-6 5-6s5 2 5 6M13 20c0-3 2-4.5 4-4.5s4 1.5 4 4.5"/>',
  plane: '<path d="M10 14 3 11l1-2 8 1 5-6c1-1 3-1 3 1l-5 6 1 8-2 1-3-7z"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>', hand: '<path d="M7 12V6a1.5 1.5 0 0 1 3 0v5M10 11V4.5a1.5 1.5 0 0 1 3 0V11M13 11V5.5a1.5 1.5 0 0 1 3 0V12M16 9.5a1.5 1.5 0 0 1 3 0V14a7 7 0 0 1-7 7c-3 0-5-2-6.5-4L4 14a1.5 1.5 0 0 1 2.5-1.5L7 13"/>',
  spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>', book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>', puzzle: '<path d="M10 3h4v3a2 2 0 1 0 4 0V3h3v7h-3a2 2 0 1 0 0 4h3v7h-7v-3a2 2 0 1 0-4 0v3H3v-7h3a2 2 0 1 0 0-4H3V3z"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6.5 7-6.5s7 2.5 7 6.5M16 4.5a3.5 3.5 0 0 1 0 7M18 13.5c2.5.5 4 3 4 6.5"/>', briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
  heart: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>', map: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>', chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  check: '<path d="m5 12 5 5 9-10"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  lock: '<rect x="5" y="11" width="14" height="9.500" rx="2.500"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>', back: '<path d="M20 12H4M11 5l-7 7 7 7"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.5 3.5-7 8-7s8 2.5 8 7"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  calc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01"/>', building: '<path d="M4 21V5l8-3 8 3v16M9 21v-5h6v5M8 8h2M14 8h2M8 12h2M14 12h2"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', send: '<path d="m4 12 16-8-6 16-2-7z"/>', star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  head: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4.500" height="6.500" rx="1.800"/><rect x="16.500" y="14" width="4.500" height="6.500" rx="1.800"/>', pen: '<path d="m4 20 1-4L16 5l3 3L8 19zM14 7l3 3"/>',
};
const icon = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n] || ""}</svg>`;
const SOCIAL_SVG = {
  facebook: '<path d="M14 8h3V4h-3c-2.8 0-4 1.8-4 4.3V10H7v4h3v7h4v-7h3l1-4h-4V8.6c0-.4.3-.6.7-.6z" fill="currentColor" stroke="none"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.4 2.6 2.2 4.4 5 4.6"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  whatsapp: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9c0 3 2.5 6 6 6l1-1.5-2-1-1 .8c-1-.5-1.8-1.3-2.3-2.3l.8-1-1-2z" fill="currentColor" stroke="none"/>',
};
const FINE = matchMedia("(hover: hover) and (pointer: fine)").matches;
const CALM = matchMedia("(prefers-reduced-motion: reduce)").matches;
/* গাঢ় লালের উপর cream আইকন, হালকা জায়গায় লাল */
const onRed = (el) => !!el.closest?.(".slab, .fly, .last, .band, .pf-l, .word, .depart, .btn-primary, #site-footer");
function cursorTrail() {
  if (!FINE || CALM) return;
  const c = document.createElement("canvas"); c.className = "trail"; c.setAttribute("aria-hidden", "true");
  document.body.appendChild(c);
  const x = c.getContext("2d"); let W, H, dpr = Math.min(devicePixelRatio || 1, 2);
  const size = () => { W = c.width = innerWidth * dpr; H = c.height = innerHeight * dpr; c.style.width = innerWidth + "px"; c.style.height = innerHeight + "px"; };
  size(); addEventListener("resize", size);
  // ছোট এডুকেশন শেপ: ক্যাপ, বই, তারা, পেন্সিল
  const shapes = ["cap", "book", "star", "dot"], cols = ["#B31A20", "#E04A52", "#86131A"];
  const parts = []; let last = 0, lx = 0, ly = 0, raf = 0;
  const glow = document.createElement("div"); glow.className = "cursor-glow"; document.body.appendChild(glow);
  addEventListener("mousemove", (e) => {
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`; glow.classList.add("on");
    const now = performance.now(), d = Math.hypot(e.clientX - lx, e.clientY - ly);
    if (now - last < 45 || d < 18) return;
    last = now; lx = e.clientX; ly = e.clientY;
    parts.push({ x: e.clientX * dpr, y: e.clientY * dpr, vx: (Math.random() - 0.5) * 0.6 * dpr, vy: (-0.4 - Math.random() * 0.6) * dpr, life: 1, s: (7 + Math.random() * 5) * dpr, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.06, k: shapes[(Math.random() * shapes.length) | 0], c: (onRed(e.target) ? ["#FBF2E5", "#F1DDC9", "#E04A52"] : cols)[(Math.random() * 3) | 0] });
    if (parts.length > 40) parts.shift();
    if (!raf) raf = requestAnimationFrame(tick);
  }, { passive: true });
  document.addEventListener("mouseleave", () => glow.classList.remove("on"));
  function draw(p) {
    x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.globalAlpha = p.life * 0.75; x.fillStyle = p.c; x.strokeStyle = p.c; x.lineWidth = 1.4 * dpr;
    const s = p.s;
    if (p.k === "cap") { x.beginPath(); x.moveTo(-s, 0); x.lineTo(0, -s * 0.5); x.lineTo(s, 0); x.lineTo(0, s * 0.5); x.closePath(); x.fill(); x.fillRect(-s * 0.45, s * 0.2, s * 0.9, s * 0.35); }
    else if (p.k === "book") { x.strokeRect(-s * 0.8, -s * 0.55, s * 1.6, s * 1.1); x.beginPath(); x.moveTo(0, -s * 0.55); x.lineTo(0, s * 0.55); x.stroke(); }
    else if (p.k === "star") { x.beginPath(); for (let i = 0; i < 10; i++) { const a = (i * Math.PI) / 5, rr = i % 2 ? s * 0.4 : s * 0.9; x.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } x.closePath(); x.fill(); }
    else { x.beginPath(); x.arc(0, 0, s * 0.3, 0, 7); x.fill(); }
    x.restore();
  }
  function tick() {
    x.clearRect(0, 0, W, H);
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= 0.022; if (p.life <= 0) parts.splice(i, 1); else draw(p); }
    raf = parts.length ? requestAnimationFrame(tick) : 0;
    if (!raf) x.clearRect(0, 0, W, H);
  }
}
function confetti() {
  if (CALM) return;
  const c = document.createElement("canvas"); c.className = "confetti"; document.body.appendChild(c);
  const x = c.getContext("2d"); c.width = innerWidth; c.height = innerHeight;
  const cols = ["#B31A20", "#E04A52", "#C4202A", "#F1DDC9", "#2B1D1B"];
  const ps = Array.from({ length: 110 }, () => ({ x: Math.random() * c.width, y: -20 - Math.random() * c.height * 0.5, r: 4 + Math.random() * 5, vy: 2 + Math.random() * 3, vx: -1.5 + Math.random() * 3, c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6 }));
  let f = 0;
  (function tick() {
    x.clearRect(0, 0, c.width, c.height);
    ps.forEach((p) => { p.y += p.vy; p.x += p.vx; p.a += 0.1; x.fillStyle = p.c; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6); x.restore(); });
    if (++f < 150) requestAnimationFrame(tick); else c.remove();
  })();
}
function twinTower(cx) {
  // ধাপে ধাপে সরু হয়ে ওঠা টাওয়ার
  const tiers = [[380, 44], [150, 38], [118, 30], [92, 22], [72, 14], [56, 6]];
  let d = "";
  for (let i = 0; i < tiers.length; i++) {
    const [y, w] = tiers[i], top = i < tiers.length - 1 ? tiers[i + 1][0] : 42;
    d += `M${cx - w / 2} ${y}V${top}H${cx + w / 2}V${y}`;
  }
  d += `M${cx} 42V8`;                                                    // চূড়া
  for (let x = -16; x <= 16; x += 8) d += `M${cx + x} 372V158`;         // সামনের লাইন
  for (let y = 180; y < 372; y += 26) d += `M${cx - 22} ${y}H${cx + 22}`; // তলা
  return d;
}
function sketchTwin() {
  return `<svg viewBox="0 0 200 400" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path class="draw" d="${twinTower(52)}"/><path class="draw" d="${twinTower(148)}"/>
    <path class="draw" d="M74 214H126M74 224H126M80 224L100 252L120 224"/>
    <path d="M0 380H200" stroke-width="2"/></svg>`;
}
function sketchHibiscus() {
  const petals = Array.from({ length: 5 }, (_, i) => {
    const a = (i * 72 - 90) * Math.PI / 180, x = 60 + Math.cos(a) * 30, y = 60 + Math.sin(a) * 30;
    return `M60 60Q${60 + Math.cos(a - 0.6) * 46} ${60 + Math.sin(a - 0.6) * 46} ${x} ${y}Q${60 + Math.cos(a + 0.6) * 46} ${60 + Math.sin(a + 0.6) * 46} 60 60`;
  }).join("");
  return `<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
    <path class="draw" d="${petals}"/><path class="draw" d="M60 60L84 30M84 30l4-3M84 30l3 4M84 30l-2-4"/></svg>`;
}
/* পুরো স্কাইলাইন (হিরো, পেজ-হেডার, ফুটারে) */
