/* সব পাতার জন্য: header, footer, জমা রাখা, form */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem("icbs:" + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem("icbs:" + k, JSON.stringify(v)); } catch { toast("এই ব্রাউজারে জমা রাখা যাচ্ছে না"); } } };
const wa = (t) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fmt = (d) => new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "long", weekday: "long" }).format(d);
let toastT; function toast(m) { let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); } t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 3200); }
/* রোডম্যাপের তারিখ: শুক্রবার ছুটি রাখলে সেদিন বাদ যায় */
function dayDate(start, n, off) { const d = new Date(start + "T12:00:00"); for (;;) { if (!(off && d.getDay() === 5) && --n === 0) return d; d.setDate(d.getDate() + 1); } }
/* শিক্ষকের বদলানো দিনগুলো: আগে জমানো কপি, তারপর নতুনটা এনে বদলে থাকলে আবার আঁকা */
if (typeof useDays === "function") useDays(store.get("days", []));
async function freshDays(redraw) {
  if (SITE.trial) return;
  let rows;
  try {
    if (/^(localhost|127\.)/.test(location.hostname)) rows = JSON.parse(localStorage.getItem("bfscrm5:ielts_days") || "[]").map(({ day, title, note, tasks }) => ({ day, title, note, tasks }));   // নিজের কম্পিউটারে: DEMO CRM-এর লেখা
    else { const r = await fetch(`${SITE.db}/rest/v1/ielts_days?select=day,title,note,tasks&order=day`, { headers: { apikey: SITE.dbKey } }); if (!r.ok) return; rows = await r.json(); }
  } catch { return; }
  if (JSON.stringify(rows) === JSON.stringify(store.get("days", []))) return;
  store.set("days", rows); useDays(rows); redraw();
}
const SKIC = { L: "head", R: "book", W: "pen", S: "mic", G: "doc", V: "star", M: "target" };
const go = () => icon("arrow", "go"), PLANE = "M23 12c0-1.200-1.600-1.800-3-1.800h-5.200L9.500 1.500H7.200l2.600 8.700H5.200L3.200 7.600H1.500L2.700 12 1.500 16.400h1.700l2-2.600h4.600l-2.600 8.700h2.300l5.300-8.700H20c1.400 0 3-.600 3-1.800z";
/* টিকিটের বারকোড: ৬০টা দাগ, একেকটা একেক দিন। শেষ করা দিন লাল হয় */
const bars = (isDone, cur) => `<div class="bars" aria-hidden="true">${Array.from({ length: 60 }, (_, i) => `<i class="${isDone(i + 1) ? "d" : i + 1 === cur ? "c" : ""}" style="--w:${[3, 1, 2, 1, 4, 1, 2, 3, 1, 2][(i * 7 + (i % 3)) % 10]}"></i>`).join("")}</div>`;
/* header আর footer */
{
  const page = location.pathname.split("/").pop() || "index.html", nav = [["index.html", "IELTS হোম"], ["roadmap.html", "রোডম্যাপ"], ["practice.html", "প্র্যাকটিস"], ...(SITE.trial ? [] : [["payment.html", "আমার payment"]])], same = (h) => h.replace(".html", "") === page.replace(".html", "");
  const links = nav.map(([h, t]) => `<a href="${h}" ${same(h) ? 'class="on" aria-current="page"' : ""}>${t}</a>`).join("") + `<a href="${SITE.main}" class="to-bfs">${icon("back")}BFS হোম</a>`;
  $("#site-header").innerHTML = `<a class="bfs-bar" href="${SITE.main}">${icon("back")}BFS হোম<span>bfsabroad.com</span></a><div class="wrap nav-in"><a href="index.html" class="logo" aria-label="IELTS Centre Bangladesh"><img src="images/bfs-logo.png" alt="" width="62" height="39"><span><b>IELTS Centre</b><small>Bangladesh</small></span></a>
    <nav class="links" id="links">${links}</nav><a href="index.html#class" class="btn btn-primary nav-cta">ক্লাসে ভর্তি</a><button class="burger" id="burger" aria-label="মেনু" aria-expanded="false" aria-controls="links">${icon("menu")}</button></div>`;
  $("#burger").onclick = () => $("#burger").setAttribute("aria-expanded", $("#links").classList.toggle("open"));
  $("#links").onclick = (e) => { if (e.target.closest("a")) { $("#links").classList.remove("open"); $("#burger").setAttribute("aria-expanded", "false"); } };
  $("#site-footer").innerHTML = `<div class="wrap"><div class="foot-in"><div class="foot-brand"><img src="images/bfs-logo-white.png" alt="BFS" width="92" height="58"><p>IELTS Centre Bangladesh, Bright Future by Sam-এর IELTS প্রস্তুতি।</p></div>
    <div><h4>পাতা</h4>${links}<a href="index.html#class">ক্লাসে ভর্তি</a></div>
    <div><h4>অফিস</h4><a href="${SITE.map}" target="_blank" rel="noopener">${icon("map")}<span>${SITE.address}</span></a>${SITE.phones.map((p) => `<a href="tel:${p.replace(/[^+\d]/g, "")}">${icon("phone")}${p}</a>`).join("")}<a href="${wa("আসসালামু আলাইকুম, IELTS নিয়ে জানতে চাই।")}" target="_blank" rel="noopener">${icon("chat")}WhatsApp</a><a href="${SITE.facebook}" target="_blank" rel="noopener">${icon("users")}Facebook</a></div></div>
    <p class="foot-note">© ${new Date().getFullYear()} Bright Future by Sam। এই সাইটের প্রশ্ন আর লেখা আমাদের নিজেদের তৈরি। IELTS-এর মালিক British Council, IDP আর Cambridge University Press &amp; Assessment; এই সাইট তাদের অনুমোদিত বা পরিচালিত নয়।</p></div>`;
  const top = () => $("#site-header").classList.toggle("scrolled", scrollY > 10); addEventListener("scroll", top, { passive: true }); top();
}
/* স্ক্রল করলে অংশগুলো উঠে আসে */
function rise() {
  const els = $$(".up, .stamp"); if (CALM || !("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("in"));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.12 }); els.forEach((e) => io.observe(e));
}
/* মাউসের কাছের ঘর বা অক্ষর উঠে আসে, যত কাছে তত বেশি */
function nearMouse(box, sel, reach = 130) {
  if (!FINE || CALM) return;
  box.addEventListener("pointermove", (e) => $$(sel, box).forEach((b) => { const r = b.getBoundingClientRect(); b.style.setProperty("--p", Math.max(0, 1 - Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2) / reach).toFixed(2)); }), { passive: true });
  box.addEventListener("pointerleave", () => $$(sel, box).forEach((b) => b.style.setProperty("--p", 0)));
}
{
  cursorTrail();
  const box = $(".hero, .band");
  if (box && FINE && !CALM) {   // টিকিট, ব্যানার আর টাওয়ার মাউসের সাথে আলাদা গতিতে নড়ে
    box.addEventListener("pointermove", (e) => { const r = box.getBoundingClientRect(); box.style.setProperty("--hx", ((e.clientX - r.left) / r.width - .5).toFixed(3)); box.style.setProperty("--hy", ((e.clientY - r.top) / r.height - .5).toFixed(3)); }, { passive: true });
    box.addEventListener("pointerleave", () => { box.style.setProperty("--hx", 0); box.style.setProperty("--hy", 0); });
  }
  if (FINE && !CALM) {   // বড় বোতাম মাউসের দিকে একটু টানে
    let ev = null; const btns = $$(".btn-lg"), pull = () => { const e = ev; ev = null;
      btns.forEach((b) => { const r = b.getBoundingClientRect(), [ox, oy] = b._o || [0, 0], x = e.clientX - (r.left - ox + r.width / 2), y = e.clientY - (r.top - oy + r.height / 2), hit = Math.abs(x) < r.width / 2 + 34 && Math.abs(y) < r.height / 2 + 34; b._o = hit ? [x * .12, y * .2] : [0, 0]; b.style.translate = hit ? `${b._o[0].toFixed(1)}px ${b._o[1].toFixed(1)}px` : ""; }); };
    addEventListener("pointermove", (e) => { if (!ev) requestAnimationFrame(pull); ev = e; }, { passive: true });
  }
  if (!CALM) addEventListener("pointerdown", (e) => { if (!e.target.closest("a, button, summary, .task")) return;   // ক্লিকে ছোট আইকন ছিটকে যায়
    const cols = onRed(e.target) ? ["#FBF2E5", "#F1DDC9"] : ["#B31A20", "#E04A52"];
    ["star", "book", "cap", "star", "pen", "check"].forEach((n, i) => { const b = document.createElement("span"), a = (i / 6) * 6.283 + Math.random() * .6, d = 40 + Math.random() * 28; b.className = "bit"; b.innerHTML = icon(n); b.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;color:${cols[i % 2]}`; document.body.appendChild(b);
      b.animate([{ transform: "scale(.3)", opacity: 1 }, { transform: `translate(${Math.cos(a) * d}px,${Math.sin(a) * d}px) rotate(${i % 2 ? 50 : -50}deg)`, opacity: 0 }], { duration: 620, easing: "cubic-bezier(.2,.8,.3,1)" }).onfinish = () => b.remove(); }); }, { passive: true });
}
