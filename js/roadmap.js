{
  let done = store.get("done", {}), cfg = store.get("cfg", {});
  const isDone = (p) => (done[p.d] || []).length >= p.tasks.length, next = () => (PLAN.find((p) => !isDone(p)) || PLAN[59]).d;
  const h = +location.hash.replace("#day-", ""); let sel = h >= 1 && h <= 60 ? h : next();
  const map = $("#map");
  function meter() {
    const n = PLAN.filter(isDone).length, min = PLAN.reduce((a, p) => a + (done[p.d] || []).reduce((s, i) => s + (p.tasks[i]?.min || 0), 0), 0);
    $("#meter").innerHTML = `<div><b>${bn(n)}/৬০</b>দিন শেষ</div><div><b>${bn(Math.floor(min / 60))} ঘ ${bn(min % 60)} মি</b>পড়া হয়েছে</div>${cfg.start ? `<div><b>${esc(new Intl.DateTimeFormat("bn-BD", { day: "numeric", month: "long" }).format(dayDate(cfg.start, 60, cfg.off)))}</b>Day 60</div>` : ""}`;
  }
  function drawMap() {
    const w = map.clientWidth, N = w > 640 ? 10 : w > 430 ? 6 : 5, rh = 98, m = 34, step = (w - 2 * m) / (N - 1), rows = 60 / N, top = 62;
    const xy = (i) => { const r = Math.floor(i / N), c = i % N; return [m + (r % 2 ? N - 1 - c : c) * step, top + r * rh]; };
    const path = (to) => { let s = ""; for (let i = 0; i <= to; i++) { const [x, y] = xy(i); if (!i) s = `M${x} ${y}`; else if (i % N === 0) { const o = x > w / 2 ? 30 : -30; s += `C${x + o} ${y - rh} ${x + o} ${y} ${x} ${y}`; } else s += `L${x} ${y}`; } return s; };
    map.style.height = top + (rows - 1) * rh + 40 + "px";
    const cur = next(), upto = cur - 1;
    map.innerHTML = `<svg aria-hidden="true"><path d="${path(59)}" fill="none" stroke="#e4dcdc" stroke-width="12" stroke-linejoin="round"/>${upto > 0 ? `<path d="${path(upto)}" fill="none" stroke="#8b1a1b" stroke-width="12" stroke-linejoin="round"/>` : ""}</svg>`
      + PHASES.map((p) => { const [x, y] = xy(p.from - 1), right = x > w - 90; return `<span class="ph" style="top:${y}px;${right ? `right:${w - x - 22}px;transform:translateY(-52px)` : `left:${x}px`}">${p.name}</span>`; }).join("")
      + PLAN.map((p, i) => { const [x, y] = xy(i), k = (done[p.d] || []).length; return `<button class="st ${MOCKS.includes(p.d) ? "mock" : ""} ${isDone(p) ? "done" : k ? "part" : ""} ${p.d === cur ? "now" : ""}" style="left:${x}px;top:${y}px" data-d="${p.d}" aria-pressed="${p.d === sel}" aria-label="Day ${p.d}: ${esc(p.title)}${isDone(p) ? ", শেষ" : ""}">${p.d}</button>`; }).join("");
  }
  function drawDay() {
    const p = PLAN[sel - 1], d = done[sel] || [], all = isDone(p);
    $("#day").innerHTML = `<p class="soft" style="margin:0">Day ${sel}${cfg.start ? ", " + esc(fmt(dayDate(cfg.start, sel, cfg.off))) : ""}</p><h2>${esc(p.title)}</h2><p class="soft">মোট ${bn(p.min)} মিনিট</p>
      ${p.tasks.map((t, i) => `<label class="task" style="--c:var(--${t.k})"><input type="checkbox" id="t${i}" data-i="${i}" ${d.includes(i) ? "checked" : ""}><b>${SKILL[t.k]}, ${bn(t.min)} মিনিট</b><span class="t">${esc(t.text)}</span>${t.link ? `<span><a href="practice.html#${t.link}">${t.link.startsWith("vocab") ? "শব্দের সেট খুলুন" : "প্র্যাকটিস খুলুন"}</a></span>` : ""}</label>`).join("")}
      <div class="row" style="padding-top:16px;border-top:1px solid var(--line)"><button class="btn sm" id="all">${all ? (sel < 60 ? `Day ${sel + 1}-এ যান` : "সব শেষ, অভিনন্দন") : "সব কাজ শেষ"}</button><button class="btn line sm" id="pv" ${sel === 1 ? "disabled" : ""}>আগের দিন</button><button class="btn line sm" id="nx" ${sel === 60 ? "disabled" : ""}>পরের দিন</button></div>`;
  }
  const go = (d, scroll) => { sel = d; history.replaceState(null, "", "#day-" + d); drawMap(); drawDay(); if (scroll && innerWidth <= 1080) $("#day").scrollIntoView({ block: "start" }); };
  const save = () => { store.set("done", done); if (!cfg.start) { cfg.start = ymd(new Date()); store.set("cfg", cfg); $("#sd").value = cfg.start; } meter(); drawMap(); };
  map.onclick = (e) => { const b = e.target.closest(".st"); if (b) { go(+b.dataset.d, true); $(`.st[data-d="${sel}"]`).focus({ preventScroll: true }); } };
  $("#day").addEventListener("change", (e) => { const i = +e.target.dataset.i, s = new Set(done[sel] || []); e.target.checked ? s.add(i) : s.delete(i); if (s.size) done[sel] = [...s]; else delete done[sel]; save(); drawDay(); $("#t" + i).focus(); if (isDone(PLAN[sel - 1])) toast(`Day ${sel} শেষ`); });
  $("#day").addEventListener("click", (e) => { const id = e.target.id; if (id === "pv") go(sel - 1); else if (id === "nx") go(sel + 1); else if (id === "all") { if (isDone(PLAN[sel - 1])) { if (sel < 60) go(sel + 1); } else { done[sel] = PLAN[sel - 1].tasks.map((_, i) => i); save(); drawDay(); toast(`Day ${sel} শেষ`); } } });
  $("#sd").value = cfg.start || ""; $("#off").checked = !!cfg.off;
  $("#sd").onchange = $("#off").onchange = () => { cfg = { ...cfg, start: $("#sd").value, off: $("#off").checked }; store.set("cfg", cfg); meter(); drawDay(); };
  $("#reset").onclick = () => { if (confirm("সব দিনের অগ্রগতি মুছে নতুন করে শুরু করবেন?")) { done = {}; cfg = {}; store.set("done", done); store.set("cfg", cfg); $("#sd").value = ""; $("#off").checked = false; meter(); go(1); } };
  $("#phases").innerHTML = PHASES.map((p) => `<li><b>${p.name}</b><span class="soft">Day ${p.from}-${p.to}</span><br>${p.note}</li>`).join("");
  meter(); drawDay(); let lw = 0; const ro = new ResizeObserver(() => { if (map.clientWidth !== lw) { lw = map.clientWidth; drawMap(); } }); ro.observe(map);
  addEventListener("hashchange", () => { const n = +location.hash.replace("#day-", ""); if (n >= 1 && n <= 60) go(n); });
}
