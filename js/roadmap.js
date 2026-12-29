{
  let done = store.get("done", {}), cfg = store.get("cfg", {});
  const isDone = (p) => p.tasks.every((_, i) => (done[p.d] || []).includes(i)), next = () => (PLAN.find((p) => !isDone(p)) || PLAN[59]).d, phaseOf = (d) => PHASES.findIndex((f) => d <= f.to);
  const h = +location.hash.replace("#day-", ""); let sel = h >= 1 && h <= 60 ? h : next(), ph = phaseOf(sel);
  const map = $("#map"), day = $("#day");
  function meter() {
    const n = PLAN.filter(isDone).length;
$("#meter").innerHTML = `৬০ দিনের ${bn(n)} দিন শেষ<span>${cfg.start ? `, Day 60 পড়বে ${esc(fmt(dayDate(cfg.start, 60, cfg.off)))}` : ", প্রথম কাজে টিক দিলে তারিখ বসে যাবে"}</span>`; $("#pg").innerHTML = bars((d) => isDone(PLAN[d - 1]), next());
  }
  function drawMap(fresh) {
    const f = PHASES[ph], cur = next();
    $("#phs").innerHTML = PHASES.map((x, i) => `<button type="button" data-ph="${i}" class="${i === ph ? "on" : ""}" aria-pressed="${i === ph}">${x.name}</button>`).join("");
    $("#pt").textContent = f.name; $("#pd").textContent = `Day ${f.from}-${f.to}`; $("#pn").textContent = f.note;
    map.classList.toggle("still", !fresh);
    map.innerHTML = PLAN.slice(f.from - 1, f.to).map((p, i) => `<button type="button" style="--i:${i}" class="${isDone(p) ? "done" : (done[p.d] || []).length ? "part" : ""} ${p.d === cur ? "now" : ""}" data-d="${p.d}" aria-pressed="${p.d === sel}" title="${esc(p.title)}" aria-label="Day ${p.d}: ${esc(p.title)}${isDone(p) ? ", শেষ" : ""}">${p.d}</button>`).join("");
  }
  const shut = (l) => { const [, k, n] = l.match(/^(\w+)-(\d+)$/) || []; return +n > ((store.get("acc", null) || {})[k] || 1); };      // এই সেট এই ফোনে তালা দেওয়া কি না
  function drawDay(fresh) {
    const p = PLAN[sel - 1], d = done[sel] || [], all = isDone(p);
day.classList.toggle("torn", all);
    day.innerHTML = `${all ? '<span class="seal" aria-hidden="true">শেষ</span>' : ""}<div class="tk-a"><p class="day-n">Day ${sel}${cfg.start ? ", " + esc(fmt(dayDate(cfg.start, sel, cfg.off))) : ""}</p><h2>${esc(p.title)}</h2><p class="meta">মোট ${bn(p.min)} মিনিট</p>${p.note ? `<div class="say">${icon("chat")}<span><b>শিক্ষকের কথা:</b> ${esc(p.note)}</span></div>` : ""}
      ${p.tasks.map((t, i) => `<label class="task">${icon(SKIC[t.k])}<span><b>${SKILL[t.k]}<small>${bn(t.min)} মিনিট</small></b><span class="t">${esc(t.text)}</span>${t.link ? `<a href="practice.html#${t.link}">${t.link.startsWith("vocab") ? "শব্দের সেট খুলুন" : "প্র্যাকটিস খুলুন"}${shut(t.link) ? icon("lock") : ""}</a>` : ""}${t.url ? `<a href="${esc(t.url)}" target="_blank" rel="noopener">শিক্ষকের দেওয়া লিংক</a>` : ""}</span><input type="checkbox" id="t${i}" data-i="${i}" ${d.includes(i) ? "checked" : ""} aria-label="${SKILL[t.k]} শেষ"></label>`).join("")}</div>
      <div class="tk-b"><button class="btn btn-primary btn-lg wide" id="all">${all ? (sel < 60 ? `Day ${sel + 1}-এ যান${go()}` : "সব শেষ, অভিনন্দন") : "সব কাজ শেষ"}</button>
      <div class="day-nav"><button class="btn btn-line" id="pv" ${sel === 1 ? "disabled" : ""}>আগের দিন</button><button class="btn btn-line" id="nx" ${sel === 60 ? "disabled" : ""}>পরের দিন</button></div></div>`;
    if (fresh) { day.classList.remove("in"); void day.offsetWidth; day.classList.add("in"); }
  }
  const pick = (d, scroll) => { sel = d; const was = ph; ph = phaseOf(d); history.replaceState(null, "", "#day-" + d); drawMap(ph !== was); drawDay(true); if (scroll && innerWidth <= 900) day.scrollIntoView({ block: "start" }); };
  const save = () => { store.set("done", done); if (!cfg.start) { cfg.start = ymd(new Date()); store.set("cfg", cfg); $("#sd").value = cfg.start; } meter(); drawMap(); };
  const cheer = () => { if (isDone(PLAN[sel - 1])) { $(".seal", day)?.classList.add("hit"); toast(`Day ${sel} শেষ`); confetti(); } };
  map.onclick = (e) => { const b = e.target.closest("button"); if (b) { pick(+b.dataset.d, true); $(`[data-d="${sel}"]`, map).focus({ preventScroll: true }); } };
  $("#phs").onclick = (e) => { const b = e.target.closest("button"); if (b) { ph = +b.dataset.ph; drawMap(true); $(`[data-ph="${ph}"]`).focus({ preventScroll: true }); } };
  day.addEventListener("change", (e) => { const i = +e.target.dataset.i, s = new Set(done[sel] || []); e.target.checked ? s.add(i) : s.delete(i); if (s.size) done[sel] = [...s]; else delete done[sel]; save(); drawDay(); $("#t" + i).focus({ preventScroll: true }); cheer(); });
  day.addEventListener("click", (e) => { const id = e.target.closest("button")?.id; if (id === "pv") pick(sel - 1, true); else if (id === "nx") pick(sel + 1, true); else if (id === "all") { if (isDone(PLAN[sel - 1])) { if (sel < 60) pick(sel + 1, true); } else { done[sel] = PLAN[sel - 1].tasks.map((_, i) => i); save(); drawDay(); cheer(); } } });
  $(".dates").open = innerWidth > 900;
  $("#sd").value = cfg.start || ""; $("#off").checked = !!cfg.off;
  $("#sd").onchange = $("#off").onchange = () => { cfg = { ...cfg, start: $("#sd").value, off: $("#off").checked }; store.set("cfg", cfg); meter(); drawDay(); };
  $("#reset").onclick = () => { if (confirm("সব দিনের অগ্রগতি মুছে নতুন করে শুরু করবেন?")) { done = {}; cfg = {}; store.set("done", done); store.set("cfg", cfg); $("#sd").value = ""; $("#off").checked = false; meter(); pick(1); } };
  meter(); drawMap(true); drawDay(); freshDays(() => { meter(); drawMap(); drawDay(); }); nearMouse(map, "button");
  addEventListener("hashchange", () => { const n = +location.hash.replace("#day-", ""); if (n >= 1 && n <= 60) pick(n); });
}
