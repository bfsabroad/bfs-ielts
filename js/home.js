{
  $$("[data-ic]").forEach((e) => (e.outerHTML = icon(e.dataset.ic, e.dataset.ic === "arrow" ? "go" : "")));
  const done = store.get("done", {}), started = Object.keys(done).length, isDone = (d) => PLAN[d - 1].tasks.every((_, i) => (done[d] || []).includes(i)), next = () => (PLAN.find((p) => !isDone(p.d)) || PLAN[59]).d;
  $("#big").innerHTML = [..."IELTS"].map((c, i) => `<i style="--i:${i}">${c}</i>`).join(""); nearMouse($(".hero"), "#big i", 230); $("#twin").innerHTML = sketchTwin();
  /* টিকিট: যে দিনটা এখন করার কথা */
  const board = () => { const p = PLAN[next() - 1], n = PLAN.filter((x) => isDone(x.d)).length;
    $("#cta").textContent = started ? `Day ${p.d} থেকে চালিয়ে যান` : "Day 1 শুরু করুন"; $("#lt").textContent = started ? `Day ${p.d}-এর পড়া মাত্র ${bn(p.min)} মিনিট` : `প্রথম দিনের পড়া মাত্র ${bn(p.min)} মিনিট`;
    $("#board").innerHTML = `<div class="tk-a"><div class="tk-route">Day ${p.d}<span aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${PLANE}"/></svg></span>Day 60</div><h2>${esc(p.title)}</h2><ul class="tk-list">${p.tasks.slice(0, 4).map((t) => `<li>${icon(SKIC[t.k])}${SKILL[t.k]}<em>${bn(t.min)} মিনিট</em></li>`).join("")}</ul></div>
      <div class="tk-b">${bars(isDone, p.d)}<p><span>৬০ দিনের ${bn(n)} দিন শেষ</span><span>মোট ${bn(p.min)} মিনিট</span></p></div>`; };
  /* আকাশপথ: মাউস, আঙুল বা কিবোর্ডের তীর দিয়ে প্লেন যেকোনো দিনে যায় */
  const sky = $("#sky"); let day = next(), W, H, pts;
  const paint = () => {
    W = sky.clientWidth; H = W < 700 ? 190 : 270; const pad = 16, at = (t) => [pad + t * (W - pad * 2), H - 44 - (H - 96) * t * t * (3 - 2 * t) + Math.sin(t * 6.283) * H * .07];
    pts = PLAN.map((_, i) => at(i / 59)); const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");
    sky.innerHTML = `<svg height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><clipPath id="cp"><rect x="0" y="0" height="${H}"/></clipPath><path class="way" d="${line}"/><path class="flown" d="${line}" clip-path="url(#cp)"/>${pts.map(([x, y], i) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${W < 700 ? 2 : 4}" class="${isDone(i + 1) ? "d" : ""}"/>`).join("")}<g class="plane"><circle class="halo" r="26"/><path d="${PLANE}" transform="scale(${W < 700 ? 1.7 : 2.3}) translate(-12 -12)"/></g></svg><input type="range" min="1" max="60" aria-label="দিন বাছুন">`;
    $("input", sky).oninput = (e) => fly(+e.target.value); fly(day, true);
  };
  const fly = (d, force) => { if (d === day && !force) return; day = d; const p = PLAN[d - 1], [x, y] = pts[d - 1], a = pts[Math.max(0, d - 2)], b = pts[Math.min(59, d)], f = PHASES.findIndex((q) => d <= q.to);
    $(".plane", sky).style.transform = `translate(${x}px,${y}px) rotate(${(Math.atan2(b[1] - a[1], b[0] - a[0]) * 57.3).toFixed(1)}deg)`; $("#cp rect").setAttribute("width", x); const r = $("input", sky); r.value = d; r.setAttribute("aria-valuetext", `Day ${d}: ${p.title}`);
    $("#legs").innerHTML = PHASES.map((q, i) => `<span class="${i === f ? "on" : ""}" style="flex:${q.to - q.from + 1} 1 0">${q.name}<small>${q.from}-${q.to}</small></span>`).join("");
    $("#now").innerHTML = `<b><small>Day</small>${d}</b><div><h3>${esc(p.title)}</h3><p>${PHASES[f].name}, ${bn(p.min)} মিনিট${isDone(d) ? ", শেষ করেছেন" : ""}</p></div><a class="btn btn-cream" href="roadmap.html#day-${d}">এই দিন খুলুন${go()}</a>`; };
  const from = (e) => { const r = sky.getBoundingClientRect(); fly(Math.min(60, Math.max(1, Math.round(((e.clientX - r.left - 16) / (r.width - 32)) * 59) + 1))); };
  sky.addEventListener("pointerdown", (e) => { sky.setPointerCapture(e.pointerId); from(e); }); sky.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse" || e.buttons) from(e); });
  board(); paint(); freshDays(() => { board(); fly(day, true); }); let w0 = innerWidth; addEventListener("resize", () => { if (innerWidth !== w0) { w0 = innerWidth; paint(); } });
  /* বোর্ডের অক্ষর উল্টে উল্টে ঠিক জায়গায় আসে */
  const AZ = "ABCDEFGHIKLNOPRSTUVW"; $$(".flaps").forEach((f) => { f.innerHTML = f.dataset.w.padEnd(10).split("").map((c) => `<i aria-hidden="true">${c.trim()}</i>`).join(""); });
  const spin = (f) => { if (CALM || f._on) return; f._on = true; const word = f.dataset.w.padEnd(10), T = $$("i", f); let n = 0; const id = setInterval(() => { n++; T.forEach((t, i) => { const end = 3 + i; if (n > end) return; t.textContent = n === end ? word[i].trim() : AZ[(Math.random() * AZ.length) | 0]; t.animate([{ transform: "perspective(120px) rotateX(-85deg)" }, { transform: "none" }], { duration: 60 }); }); if (n > 13) { clearInterval(id); f._on = false; } }, 62); };
  $$(".gate").forEach((g) => g.addEventListener("pointerenter", () => spin($(".flaps", g))));
  if ("IntersectionObserver" in window) { const io = new IntersectionObserver((es) => { if (es[0].isIntersecting) { io.disconnect(); $$(".flaps").forEach((f, i) => setTimeout(spin, i * 130, f)); } }, { threshold: .25 }); io.observe($(".depart")); }
  rise();
  $("#addr").textContent = SITE.address; $("#wa").href = wa("আসসালামু আলাইকুম, IELTS ক্লাস নিয়ে জানতে চাই।");
  $("#tels").innerHTML = SITE.phones.map((p) => `<a href="tel:${p.replace(/[^+\d]/g, "")}">${p}</a>`).join("");
  $("#lead").onsubmit = (e) => {
    e.preventDefault(); const f = e.target, d = Object.fromEntries(new FormData(f)), err = $("#le"), digits = d.phone.replace(/[০-৯]/g, (c) => "০১২৩৪৫৬৭৮৯".indexOf(c)).replace(/\D/g, "");
    const msg = !d.name.trim() ? "নামটা লিখুন" : !/^(88)?01[3-9]\d{8}$/.test(digits) ? "ফোন নাম্বারটা ঠিক নেই, ১১ সংখ্যার নাম্বার দিন" : "";
    err.hidden = !msg; err.textContent = msg; if (msg) return (!d.name.trim() ? $("#ln") : $("#lp")).focus();
    const body = new URLSearchParams({ type: "ielts_enquiry", time: new Date().toLocaleString("en-GB"), name: d.name.trim(), phone: digits.slice(-11), need: d.need, exam_time: d.when, page: "ielts" });
    const ok = () => { f.innerHTML = `<h3 id="thx" tabindex="-1">পেয়েছি, ধন্যবাদ।</h3><p>অফিস খোলা থাকলে আমরা ফোন করব। তাড়া থাকলে WhatsApp-এ লিখুন।</p><a class="btn btn-primary" target="_blank" rel="noopener" href="${wa(`আমি ${d.name.trim()}। ${d.need} নিয়ে জানতে চাই।`)}">WhatsApp-এ লিখুন</a>`; $("#thx").focus(); };
    if (/^(localhost|127\.)/.test(location.hostname)) return ok();   // নিজের কম্পিউটারে পরীক্ষার সময় Sheet-এ যায় না
    const b = f.querySelector("button"); b.disabled = true;
    fetch(SITE.sheetUrl, { method: "POST", mode: "no-cors", body }).then(ok).catch(() => { b.disabled = false; err.hidden = false; err.textContent = "পাঠানো যায়নি। ইন্টারনেট দেখে আবার চাপুন, অথবা ফোন করুন।"; });
  };
}
