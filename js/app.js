/* সব পাতার জন্য: header, footer, জমা রাখা, form */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const bn = (n) => String(n).replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[d]);
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem("icbs:" + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem("icbs:" + k, JSON.stringify(v)); } catch { toast("এই ব্রাউজারে জমা রাখা যাচ্ছে না"); } } };
const wa = (t) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(t)}`;
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const fmt = (d) => new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "long", weekday: "long" }).format(d);
const badge = (k) => `<span class="k" style="--c:var(--${k})" aria-hidden="true">${k}</span>`;
let toastT; function toast(m) { let t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.append(t); } t.textContent = m; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => (t.hidden = true), 3200); }
/* রোডম্যাপের তারিখ: শুক্রবার ছুটি রাখলে সেদিন বাদ যায় */
function dayDate(start, n, off) { const d = new Date(start + "T12:00:00"); for (;;) { if (!(off && d.getDay() === 5) && --n === 0) return d; d.setDate(d.getDate() + 1); } }
{
  const page = location.pathname.split("/").pop() || "index.html", nav = [["index.html", "হোম"], ["roadmap.html", "৬০ দিনের রোডম্যাপ"], ["practice.html", "প্র্যাকটিস"]];
  $("#top").innerHTML = `<div class="in"><a class="brand" href="index.html"><img src="images/bfs-logo.png" alt="BFS" width="62" height="39"><span>${SITE.name}<small>Bright Future by Sam</small></span></a>
    <button class="menu" id="menu" aria-expanded="false" aria-controls="nav">মেনু</button>
    <nav class="nav" id="nav">${nav.map(([h, t]) => `<a href="${h}" ${h.replace(".html", "") === page.replace(".html", "") ? 'aria-current="page"' : ""}>${t}</a>`).join("")}<a class="btn sm" href="index.html#class">ক্লাসে ভর্তি</a></nav></div>`;
  $("#menu").onclick = (e) => e.target.setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
  $("#nav").onclick = (e) => { if (e.target.closest("a")) { $("#nav").classList.remove("open"); $("#menu").setAttribute("aria-expanded", "false"); } };
  $("#foot").innerHTML = `<div class="in"><div><img src="images/bfs-logo-white.png" alt="BFS" width="92" height="58"><p>${SITE.name}</p><p><a href="${SITE.main}">মালয়েশিয়ায় পড়াশোনা: bfsabroad.com</a></p></div>
    <div><p>${SITE.address}</p><p><a href="${SITE.map}" target="_blank" rel="noopener">ম্যাপে দেখুন</a></p>${SITE.phones.map((p) => `<p><a href="tel:${p.replace(/[^+\d]/g, "")}">${p}</a></p>`).join("")}<p><a href="${wa("আসসালামু আলাইকুম, IELTS নিয়ে জানতে চাই।")}" target="_blank" rel="noopener">WhatsApp-এ লিখুন</a></p></div>
    <p class="small" style="max-width:36ch">এই সাইটের প্রশ্ন আর লেখা আমাদের নিজেদের তৈরি। IELTS-এর মালিক British Council, IDP আর Cambridge University Press &amp; Assessment; এই সাইট তাদের অনুমোদিত বা পরিচালিত নয়।</p></div>`;
}
