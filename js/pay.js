/* প্র্যাকটিসের তালা: প্রতিটার ১ম সেট ফ্রি। টাকা দিলে শুধু সেই সেটগুলো খোলে যেগুলো অফিস access-এ দিয়েছে (CRM: Practice payments)।
   তালা দেওয়া প্রশ্ন এই সাইটের কোনো ফাইলে নেই, code মিললে database পাঠায় (ielts_open)। দাম আর নাম্বার CRM থেকে আসে। */
const PAY = (() => {
  const LISTS = { vocab: WORDS, listening: LISTENING, reading: READING, writing: WRITING, speaking: CUES }, NAMES = { vocab: ["star", "শব্দের সেট"], listening: ["head", "Listening"], reading: ["book", "Reading"], writing: ["pen", "Writing"], speaking: ["mic", "Speaking"] };
  /* access = { vocab: 5, reading: 0, ... }: ৫ নম্বর সেট পর্যন্ত খোলা, 0 = বন্ধ, 999 = সব। list: ফ্রি সেট বাদে কোনটায় কয়টা খোলে */
  const list = (a) => Object.keys(LISTS).map((k) => [k, Math.min(a ? a[k] : 999, LISTS[k].length) - 1]).filter((x) => x[1] > 0), count = (a) => list(a).reduce((s, x) => s + x[1], 0), all = (a) => Object.keys(LISTS).every((k) => a[k] >= LISTS[k].length);
  const local = /^(localhost|127\.)/.test(location.hostname);      // নিজের কম্পিউটারে: DEMO CRM-এর সাথে চলে, database-এ যায় না
  const rpc = async (fn, body = {}) => {
    if (SITE.trial) throw new Error("PAY_OFF");
    if (local) return (await import("../paid/demo.js")).rpc(fn, body);
    const r = await fetch(`${SITE.db}/rest/v1/rpc/${fn}`, { method: "POST", headers: { apikey: SITE.dbKey, "Content-Type": "application/json" }, body: JSON.stringify(body) }), d = await r.json().catch(() => null);
    if (!r.ok) throw new Error((d && d.message) || "NET"); return d;
  };
  const device = () => { let d = store.get("device", ""); if (!d) { d = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, "0")).join(""); store.set("device", d); } return d; };
  const WHY = { PAY_OFF: "টাকা নেওয়া এখনো শুরু হয়নি। WhatsApp-এ লিখুন।", BAD_NAME: "নামটা লিখুন", BAD_PHONE: "ফোন নাম্বারটা ঠিক নেই, ১১ সংখ্যার নাম্বার দিন", BAD_METHOD: "bKash না Nagad, বেছে দিন", BAD_TRX: "Transaction ID ঠিক নেই। টাকা পাঠানোর SMS-এ যেটা আছে, হুবহু সেটা লিখুন।", TRX_USED: "এই Transaction ID আগেই জমা পড়েছে। ভুল মনে হলে WhatsApp-এ লিখুন।", TOO_MANY: "অনেকবার পাঠানো হয়েছে। একটু পরে চেষ্টা করুন, অথবা WhatsApp-এ লিখুন।",
    none: "এই code মিলছে না। অক্ষরগুলো আবার দেখুন।", devices: "এই code দুটো ফোন বা কম্পিউটারে চালু আছে। নতুনটায় খুলতে WhatsApp-এ লিখুন।", blocked: "এই code বন্ধ আছে। WhatsApp-এ লিখুন।", pending: "টাকাটা এখনো মেলানো হয়নি।", rejected: "এই টাকাটা মেলেনি।" };
  const STUB = Object.fromEntries(Object.entries(LISTS).map(([k, l]) => [k, l.slice()]));      // তালা দেওয়া অবস্থার তালিকা
  let acc = null;      // এই ফোনে যা খোলা
  const why = (m) => WHY[m] || "সংযোগ হয়নি। ইন্টারনেট দেখে আবার চাপুন।";
  const put = (a, sets) => { acc = a; store.set("acc", a); for (const k in LISTS) STUB[k].forEach((x, i) => { LISTS[k][i] = x; }); sets.forEach((s) => { if (LISTS[s.kind]) LISTS[s.kind][s.n - 1] = s.body; }); };
  const drop = () => { put(null, []); store.set("pass", null); sessionStorage.removeItem("icbs:sets"); };
  const keep = (a, s) => { try { sessionStorage.setItem("icbs:sets", JSON.stringify({ a, s, t: Date.now() })); } catch { /* জায়গা না থাকলে পরের বার আবার আনবে */ } };
  const kept = () => { try { return JSON.parse(sessionStorage.getItem("icbs:sets")); } catch { return null; } };
  /* key = code, অথবা যে ফোন থেকে টাকার তথ্য দেওয়া হয়েছে তার নিজের নম্বর */
  async function open(key) {
    const r = await rpc("ielts_open", { p_key: key, p_device: device() });
    if (r.status === "approved") { put(r.access, r.sets); keep(r.access, r.sets); store.set("pass", r.code); store.set("mypay", { k: r.code }); store.set("payreq", null); }
    return r.status;
  }
  /* পাতা খুললে: আগে খোলা থাকলে নিজে থেকেই খোলে */
  let state = "", busy = null, tell = () => {};
  const pass = store.get("pass", ""), old = pass && kept();
  if (old && old.a) { put(old.a, old.s); if (local || Date.now() - old.t > 6e4) sync(); }
  else if (pass) busy = open(pass).then((s) => { if (s !== "approved") { state = s; if (s !== "devices") drop(); } }, () => { state = "net"; }).finally(() => { busy = null; });
  /* অফিস access বদলালে বা code বন্ধ করলে পরের বার পাতা খুললেই মেলে */
  async function sync() {
    const r = await rpc("ielts_my", { p_key: pass, p_phone: "", p_device: device() }).catch(() => null); if (!r) return;
    if (r.status !== "approved") { drop(); state = r.status; return tell(); }
    if (r.here && JSON.stringify(list(r.access)) === JSON.stringify(list(acc))) return keep(old.a, old.s);
    const s = await open(pass).catch(() => "net"); if (s === "devices") { drop(); state = s; } if (s !== "net") tell();
  }
  const locked = (k, i) => !!(LISTS[k] && LISTS[k][i] && LISTS[k][i].locked);

  /* তালার পাতা: ধাপ buy (দাম) → form (টাকা পাঠানোর তথ্য) → wait (অফিস মেলাচ্ছে); code থাকলে code; কিছু খোলা আছে কিন্তু এই সেট নেই হলে mine */
  /* ফ্রি trial-এ তালার পাতা: টাকা বা code-এর কথা নেই */
  function trial(room, kind, title, chips) {
    room.innerHTML = `<div class="pass-form lk"><div class="pf-l"><p class="lk-k">${icon("lock")}তালা দেওয়া</p><h2 class="h2">${title}</h2><p>এখন যেগুলো ফ্রি:</p><ul>${Object.values(NAMES).map(([i, t]) => `<li>${icon(i)}<span>${t} ১</span></li>`).join("")}</ul></div>
      <div class="pf-r"><h3>এই সেটটা এখনো খোলা হয়নি</h3><p>এখন ফ্রি trial চলছে। প্রতিটার প্রথম সেট করতে পারবেন, বাকিগুলো পরে খোলা হবে।</p><a class="btn btn-primary btn-lg wide" href="#${kind}-1">ফ্রি সেট ১ করুন</a><a class="btn btn-line btn-lg wide" href="${wa(`আসসালামু আলাইকুম, IELTS প্র্যাকটিসের বাকি সেট কবে খুলবে জানতে চাই।`)}" target="_blank" rel="noopener">WhatsApp-এ লিখুন</a></div></div>
      <div class="lk-o"><h3>অন্য সেট</h3>${chips}</div>`;
    return () => {};
  }
  function panel(room, kind, n, title, chips, redraw) {
    if (SITE.trial) return trial(room, kind, title, chips);
    let off = false, timer, info = null, step = acc ? "mine" : store.get("payreq", null) ? "wait" : "buy", how = "bKash", vals = {}, note = "";
    room.innerHTML = `<div class="pass-form lk"><div class="pf-l"><p class="lk-k">${icon("lock")}তালা দেওয়া</p><h2 class="h2">${title}</h2><p>প্রতিটার প্রথম সেট ফ্রি।</p><ul></ul></div><div class="pf-r" id="lk" aria-live="polite"></div></div>
      <div class="lk-o"><h3>অন্য সেট</h3>${chips}</div>`;
    const box = $("#lk"), ask = (t) => `<a href="${wa(t)}" target="_blank" rel="noopener">WhatsApp-এ লিখুন</a>`, err = (m) => { const e = $("#lke", box); if (e) { e.hidden = !m; e.textContent = m; } };
    const side = (a, t) => { $(".pf-l > p:not(.lk-k)", room).textContent = t; $(".pf-l ul", room).innerHTML = list(a).map(([k, n]) => `<li>${icon(NAMES[k][0])}<span>${bn(n)}টা ${NAMES[k][1]}</span></li>`).join(""); };
    const plain = title.replace(/<\/small>/, ": ").replace(/<[^>]+>/g, "");
    const V = {
      mine: () => { side(acc, "প্রতিটার প্রথম সেট ছাড়াও আপনার খোলা আছে:"); return `<h3>এই সেটটা আপনার access-এ নেই</h3><p>এটাও খুলতে চাইলে WhatsApp-এ লিখুন।</p><a class="btn btn-primary btn-lg wide" href="${wa(`আসসালামু আলাইকুম, আমার IELTS প্র্যাকটিসের code ${store.get("pass", "")}। এই সেটটাও খুলতে চাই: ${plain}`)}" target="_blank" rel="noopener">WhatsApp-এ লিখুন</a><a class="btn btn-line btn-lg wide" href="payment.html">আমার payment</a>`; },
      load: () => `<p>একটু দাঁড়ান, খুলছি…</p>`,
      buy: () => info && info.price && (info.bkash || info.nagad) ? `<p class="lk-p"><b>৳${bn(info.price)}</b><span>এক payment-এ ${bn(count(info.access))}টা সেট</span></p>${note ? `<p class="err">${note}</p>` : info.access[kind] > n ? "" : `<p class="err">এই সেটটা এই payment-এ নেই। এটা চাইলে ${ask(`আসসালামু আলাইকুম, IELTS প্র্যাকটিসের এই সেটটা খুলতে চাই: ${plain}`)}।</p>`}<button class="btn btn-primary btn-lg wide" data-s="form">টাকা দিয়ে খুলুন</button><button class="btn btn-line btn-lg wide" data-s="code">আমার code আছে</button><p class="soft small" style="margin:0">bKash বা Nagad-এ টাকা পাঠাতে হয়। একটা code দুটো ফোন বা কম্পিউটারে চলে।</p>`
        : `<h3>${info ? "দাম জানতে WhatsApp-এ লিখুন" : "সংযোগ হয়নি"}</h3><p>${info ? ask("আসসালামু আলাইকুম, IELTS প্র্যাকটিসের সেট খুলতে চাই।") : "ইন্টারনেট দেখে পাতাটা আবার খুলুন।"}</p><button class="btn btn-line btn-lg wide" data-s="code">আমার code আছে</button>`,
      form: () => { const ways = ["bKash", "Nagad"].filter((w) => info[w.toLowerCase()]); if (!ways.includes(how)) how = ways[0]; const num = info[how.toLowerCase()];
        return `<h3>১. এই নাম্বারে ৳${bn(info.price)} Send Money করুন</h3><div class="chips" style="margin:0">${ways.map((w) => `<button type="button" data-w="${w}" class="${w === how ? "on" : ""}" aria-pressed="${w === how}">${w}</button>`).join("")}</div><div class="lk-n"><b>${esc(num)}</b><button type="button" class="btn btn-line" data-copy="${esc(num)}">কপি</button></div>
        <h3>২. পাঠানোর পর এগুলো দিন</h3><form id="lkf" novalidate><label class="fld"><span>নাম</span><input name="name" autocomplete="name" maxlength="100" value="${esc(vals.name || "")}"></label><label class="fld"><span>আপনার ফোন নাম্বার</span><input name="phone" type="tel" autocomplete="tel" maxlength="20" placeholder="01XXXXXXXXX" value="${esc(vals.phone || "")}"></label>
        <label class="fld"><span>Transaction ID</span><input name="trx" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="24" placeholder="SMS-এ যেটা এসেছে" value="${esc(vals.trx || "")}"></label><p id="lke" class="err" role="alert" hidden></p><button class="btn btn-primary btn-lg wide">টাকা পাঠিয়েছি</button></form><button class="lk-b" data-s="buy">ফিরে যান</button>`; },
      wait: () => { const q = store.get("payreq", {}); return `<h3>তথ্য পেয়েছি, টাকাটা মেলানো হচ্ছে</h3><p>অফিস মিলিয়ে নিলেই এই ফোনে সেটগুলো নিজে থেকে খুলে যাবে। Code-টা WhatsApp-এও পাঠানো হবে। অবস্থাটা পরে <a href="payment.html">আমার payment</a> পাতায় দেখতে পারবেন।</p><dl class="lk-d"><dt>Transaction ID</dt><dd>${esc(q.trx)}</dd><dt>পাঠিয়েছেন</dt><dd>${esc(q.method)}, ৳${bn(q.amount)}</dd></dl><p id="lke" class="err" role="alert" hidden></p><button class="btn btn-primary btn-lg wide" data-check>খুলেছে কি না দেখুন</button><p class="small" style="margin:0">দেরি হলে ${ask(`আসসালামু আলাইকুম, IELTS প্র্যাকটিসের টাকা পাঠিয়েছি। ${q.method}, Transaction ID: ${q.trx}`)}।</p>`; },
      code: () => `<h3>আপনার code লিখুন</h3><form id="lkc" novalidate><label class="fld"><span>Code</span><input name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="20" placeholder="IE-XXXX-XXXX"></label><p id="lke" class="err" role="alert" hidden></p><button class="btn btn-primary btn-lg wide">সেট খুলুন</button></form><button class="lk-b" data-s="buy">ফিরে যান</button>`,
    };
    const show = (s, focus) => { step = s; clearTimeout(timer); box.innerHTML = V[s](); $(".lk", room).classList.toggle("lk-go", s !== "buy" && s !== "mine"); if (focus) $("input, .btn", box)?.focus({ preventScroll: true }); if (s === "wait") poll(); };
    const won = () => { if (off) return; toast("আপনার সেটগুলো খুলে গেছে"); confetti(); redraw(); };
    const check = async (tell) => {      // অফিস অনুমোদন দিয়েছে কি না
      const q = store.get("payreq", null); if (!q) return;
      const s = await open(q.id).catch(() => "net"); if (off) return;
      if (s === "approved") return won();
      if (s === "rejected" || s === "none" || s === "blocked") { store.set("payreq", null); note = s === "blocked" ? WHY.blocked : `Transaction ID ${esc(q.trx)} মেলেনি। ঠিক ID দিয়ে আবার পাঠান, অথবা WhatsApp-এ লিখুন।`; info ||= await rpc("ielts_pay_info").catch(() => null); return off || show("buy"); }
      if (tell) err(s === "pending" ? "এখনো মেলানো হয়নি। একটু পরে আবার দেখুন।" : why(s));
    };
    const poll = () => { timer = setTimeout(async () => { if (!document.hidden) await check(); if (!off && step === "wait") poll(); }, local ? 2500 : 30000); };
    box.onclick = async (e) => { const b = e.target.closest("button"); if (!b) return;
      if (b.dataset.s) { note = ""; show(b.dataset.s, true); } else if (b.dataset.w) { hold(); how = b.dataset.w; show("form"); $(`[data-w="${how}"]`, box).focus({ preventScroll: true }); }
      else if (b.dataset.copy) navigator.clipboard.writeText(b.dataset.copy).then(() => toast("নাম্বার কপি হয়েছে"), () => toast("কপি করা যায়নি"));
      else if ("check" in b.dataset) { b.disabled = true; await check(true); b.disabled = false; } };
    const hold = () => { const f = $("#lkf", box); if (f) vals = Object.fromEntries(new FormData(f)); };
    box.onsubmit = async (e) => { e.preventDefault(); const f = e.target, b = $("button.btn-primary", f), d = Object.fromEntries(new FormData(f)), bad = (m, n) => { err(why(m)); if (n) f.elements[n].focus(); }; err("");
      if (f.id === "lkc") { if (d.code.replace(/[^a-z0-9]/gi, "").length < 10) return bad("none", "code"); b.disabled = true; const s = await open(d.code).catch(() => "net"); if (off) return; b.disabled = false; return s === "approved" ? won() : bad(s, "code"); }
      const phone = d.phone.replace(/[০-৯]/g, (c) => "০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\D/g, "").replace(/^88/, ""), trx = d.trx.replace(/\s/g, "").toUpperCase();
      if (!d.name.trim()) return bad("BAD_NAME", "name"); if (!/^01[3-9]\d{8}$/.test(phone)) return bad("BAD_PHONE", "phone"); if (!/^[A-Z0-9]{6,20}$/.test(trx)) return bad("BAD_TRX", "trx");
      b.disabled = true;
      try { const id = await rpc("ielts_pay_request", { p_name: d.name.trim(), p_phone: phone, p_method: how, p_trx: trx }); store.set("payreq", { id, trx, method: how, amount: info.price }); store.set("mypay", { k: id }); if (!off) show("wait"); }
      catch (x) { b.disabled = false; if (!off) bad(x.message, x.message.startsWith("TRX") || x.message === "BAD_TRX" ? "trx" : ""); } };
    (async () => {
      if (busy) { box.innerHTML = V.load(); await busy; if (off) return; if (!locked(kind, n) || acc) return redraw(); }
      if (step === "mine") return show("mine");
      if (state) { note = why(state); state = ""; }
      if (step === "wait") { show("wait"); check(); }
      info = await rpc("ielts_pay_info").catch(() => null); if (off) return;
      if (info) side(info.access, "প্রতিটার প্রথম সেট ফ্রি। একবার টাকা দিলে আরও খোলে:");
      if (step === "buy") show("buy");
    })();
    return () => { off = true; clearTimeout(timer); };
  }
  /* "আমার payment" পাতা (js/payment.js) এগুলো নেয় */
  const mine = (m) => rpc("ielts_my", { p_key: m.k, p_phone: m.p || "", p_device: device() });
  return { locked, panel, ready: () => busy, mine, open, why, info: () => rpc("ielts_pay_info"), list, count, all, NAMES, onChange: (f) => { tell = f; }, every: local ? 2500 : 30000 };
})();
