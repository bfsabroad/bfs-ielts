{
  const room = $("#room"), TABS = [["vocab", "শব্দ", "star"], ["listening", "Listening", "head"], ["reading", "Reading", "book"], ["writing", "Writing", "pen"], ["speaking", "Speaking", "mic"], ["band", "Band calculator", "calc"]];
  let stop = () => {};                                   // পাতা বদলালে ঘড়ি, অডিও আর রেকর্ডিং বন্ধ
  const picks = (id, list, n) => `<div class="chips">${list.map((t, i) => `<a href="#${id}-${i + 1}" ${i === n ? 'aria-current="true"' : ""}>${PAY.locked(id, i) ? icon("lock", "lk-i") : ""}${esc(t)}</a>`).join("")}</div>`;
  const names = { vocab: () => { const best = store.get("vocab", {}); return WORDS.map((w, j) => w.name + (best[j + 1] ? ` ${best[j + 1]}/8` : "")); }, listening: () => LISTENING.map((x) => x.title), reading: () => READING.map((x) => x.title), writing: () => WRITING.map((x, i) => `${i + 1}. ${x.k}`), speaking: () => CUES.map((x) => x[0].replace(/^Describe (an? |the )?(.)/, (_, a, c) => c.toUpperCase())) };
  const chips = (id, n) => picks(id, names[id](), n);
  const mmss = (s) => `${s < 0 ? "-" : ""}${String(Math.floor(Math.abs(s) / 60)).padStart(2, "0")}:${String(Math.abs(s) % 60).padStart(2, "0")}`;
  const timer = (el, sec, end) => { const t0 = Date.now(); let fired = false; const f = () => { const l = sec - Math.floor((Date.now() - t0) / 1000); el.textContent = mmss(l); el.classList.toggle("over", l < 0); if (l <= 0 && !fired) { fired = true; end && end(); } }; f(); const id = setInterval(f, 250); return () => clearInterval(id); };
  const norm = (s) => s.toLowerCase().replace(/[.,!?'"£$]/g, (c) => (c === "." ? "." : "")).replace(/\s+/g, " ").trim().replace(/^(a|an|the) /, "").replace(/\.$/, "");
  const right = (val, ans) => ans.split("|").some((a) => norm(a) === norm(val));

  const rooms = {
    vocab(n) {
      const set = WORDS[n] || WORDS[0]; let i = 0, at = 0, open = false, quiz = null;
      const card = () => { const w = set.words[i]; return `<button class="word ${open || i !== at ? "flip" : ""}" id="card" aria-live="polite"><b lang="en">${esc(w[0])}</b>${open ? `<span>${esc(w[1])}</span><span lang="en">${esc(w[2])}</span>` : `<span>মানে দেখতে চাপুন</span>`}</button><div class="row" style="margin-top:16px"><button class="btn btn-line" id="pv">আগেরটা</button><span>${bn(i + 1)}/${bn(set.words.length)}</span><button class="btn btn-primary" id="nx">পরেরটা</button><button class="btn btn-line" id="say">উচ্চারণ শুনুন</button><button class="btn btn-line" id="qz">কুইজ দিন</button></div>`; };
      const mix = (a) => a.map((x) => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
      const quizView = () => { if (quiz.at >= quiz.list.length) { const best = store.get("vocab", {}); best[n + 1] = Math.max(best[n + 1] || 0, quiz.ok); store.set("vocab", best); return `<h3>${bn(quiz.ok)}/${bn(quiz.list.length)} ঠিক হয়েছে</h3>${quiz.miss.length ? `<p>খাতায় তুলুন:</p><ul>${quiz.miss.map((w) => `<li><b lang="en">${esc(w[0])}</b>: ${esc(w[1])}</li>`).join("")}</ul>` : "<p>সব ঠিক। পরের সেটে যেতে পারেন।</p>"}<div class="row"><button class="btn btn-primary" id="qz">আবার দিন</button><button class="btn btn-line" id="cards">কার্ডে ফিরে যান</button></div>`; }
        const w = quiz.list[quiz.at]; quiz.o ||= mix([w, ...mix(set.words.filter((x) => x !== w)).slice(0, 3)]);
        return `<p class="soft">${bn(quiz.at + 1)}/${bn(quiz.list.length)}</p><h3 style="font-size:34px" lang="en">${esc(w[0])}</h3><div class="opts col">${quiz.o.map((x, j) => `<button class="btn btn-line" style="justify-content:start${quiz.ans != null ? (x === w ? ";background:#e5f3ea" : j === quiz.ans ? ";background:#fbe6e4" : "") : ""}" data-o="${j}" ${quiz.ans != null ? "disabled" : ""}>${esc(x[1])}</button>`).join("")}</div>${quiz.ans != null ? `<p class="fb ${quiz.o[quiz.ans] === w ? "ok" : "no"}" lang="en">${esc(w[2])}</p><button class="btn btn-primary" id="qn">পরেরটা</button>` : ""}`; };
      room.innerHTML = `<div class="two"><div><h2 lang="en">${esc(set.name)}</h2><div id="v"></div></div><div><h3>২০টা সেট</h3>${chips("vocab", WORDS.indexOf(set))}</div></div>`;
      const v = $("#v"), draw = () => { v.innerHTML = quiz ? quizView() : card(); at = i; }; draw();
      v.onclick = (e) => { const b = e.target.closest("button"); if (!b) return; const id = b.id, L = set.words.length;
        if (id === "card") open = !open; else if (id === "nx") { i = (i + 1) % L; open = false; } else if (id === "pv") { i = (i + L - 1) % L; open = false; }
        else if (id === "say") return speak(set.words[i][0] + ". " + set.words[i][2]);
        else if (id === "qz") quiz = { list: mix(set.words), at: 0, ok: 0, miss: [] }; else if (id === "cards") quiz = null;
        else if (id === "qn") { quiz.at++; quiz.ans = null; quiz.o = null; } else if (b.dataset.o) { quiz.ans = +b.dataset.o; const w = quiz.list[quiz.at]; quiz.o[quiz.ans] === w ? quiz.ok++ : quiz.miss.push(w); }
        draw(); (id && $("#" + id, v) || $("#qn", v) || $("button", v))?.focus({ preventScroll: true }); };
    },
    listening(n) {
      const t = LISTENING[n] || LISTENING[0]; let plays = 0;
      room.innerHTML = `${chips("listening", LISTENING.indexOf(t))}<div class="two"><div><h2 lang="en">${esc(t.title)}</h2><p>আগে প্রশ্নগুলো পড়ে নিন, তারপর চালান। আসল পরীক্ষায় একবারই শোনা যায়।</p>
        <div class="eq" id="eq" aria-hidden="true">${Array.from({ length: 28 }, (_, i) => `<i style="--i:${(i * 7) % 11}"></i>`).join("")}</div><div class="row"><button class="btn btn-primary" id="play">${icon("head")}শুনুন</button><button class="btn btn-line" id="halt">থামান</button><label class="row"><input type="checkbox" id="slow">ধীরে</label></div><p id="pn" class="soft" role="status" style="margin-top:12px">কণ্ঠটা কম্পিউটারের। শব্দ না এলে ফোনের ভলিউম আর silent mode দেখুন।</p></div>
        <form id="qf" novalidate>${t.q.map((q, i) => `<div class="q"><label class="f"><span lang="en">${i + 1}. ${esc(q[0])}</span><input id="g${i}" autocomplete="off" autocapitalize="off" spellcheck="false"></label><div id="f${i}"></div></div>`).join("")}<button class="btn btn-primary">উত্তর মেলান</button><div id="res" role="status" style="margin-top:16px"></div></form></div>`;
      $("#play").onclick = () => { if (!("speechSynthesis" in window)) return ($("#pn").textContent = "এই ব্রাউজারে অডিও চলে না। Chrome বা Safari-তে খুলুন।"); plays++; $("#pn").textContent = `${bn(plays)} বার চালিয়েছেন`; speak(t.script.split("|"), $("#slow").checked ? 0.78 : 0.95); };
      $("#halt").onclick = () => speechSynthesis?.cancel();
      $("#qf").onsubmit = (e) => { e.preventDefault(); let ok = 0; t.q.forEach((q, i) => { const r = right($("#g" + i).value, q[1]); ok += r; $("#f" + i).innerHTML = `<p class="fb ${r ? "ok" : "no"}">${r ? "ঠিক" : `সঠিক উত্তর: <b lang="en">${esc(q[1].split("|")[0])}</b>`}</p>`; }); $("#res").innerHTML = `<h3>${bn(ok)}/${bn(t.q.length)}</h3><details><summary>Script দেখুন</summary><div lang="en">${t.script.split("|").map((l) => `<p>${esc(l.trim())}</p>`).join("")}</div></details>`; };
      stop = () => window.speechSynthesis?.cancel();
    },
    reading(n) {
      const t = READING[n] || READING[0]; let off = () => {};
      room.innerHTML = `${chips("reading", READING.indexOf(t))}<div class="two"><article class="pass" lang="en"><h2>${esc(t.title)}</h2>${t.text.split("\n").map((p) => `<p>${esc(p)}</p>`).join("")}</article>
        <form id="qf" class="sticky" novalidate style="max-height:calc(100vh - 100px);overflow:auto;padding-right:6px"><div class="row" style="padding-bottom:14px"><span class="clock" id="ck">${mmss(t.minutes * 60)}</span><button type="button" class="btn btn-line" id="go">ঘড়ি চালু</button></div>
        ${t.q.map((q, i) => { const o = q[0] === "t" ? ["True", "False", "Not Given"] : q[4]; return `<div class="q" role="group" aria-labelledby="ql${i}"><p id="ql${i}" lang="en">${i + 1}. ${esc(q[1])}</p>${q[0] === "g" ? `<input id="g${i}" aria-labelledby="ql${i}" autocomplete="off" autocapitalize="off" spellcheck="false">` : `<div class="opts ${q[0] === "m" ? "col" : ""}" lang="en">${o.map((x) => `<label><input type="radio" name="q${i}" value="${esc(x)}">${esc(x)}</label>`).join("")}</div>`}<div id="f${i}"></div></div>`; }).join("")}
        <button class="btn btn-primary">উত্তর মেলান</button><div id="res" role="status" style="margin-top:14px"></div></form></div>`;
      $("#go").onclick = (e) => { off(); off = timer($("#ck"), t.minutes * 60, () => toast("সময় শেষ")); e.target.textContent = "আবার শুরু"; };
      $("#qf").onsubmit = (e) => { e.preventDefault(); off(); let ok = 0; t.q.forEach((q, i) => { const val = q[0] === "g" ? $("#g" + i).value : $(`[name=q${i}]:checked`)?.value || "", r = q[0] === "g" ? right(val, q[2]) : val === q[2]; ok += r; $("#f" + i).innerHTML = `<p class="fb ${r ? "ok" : "no"}">${r ? "ঠিক।" : `সঠিক উত্তর: <b lang="en">${esc(q[2].split("|")[0])}</b>।`} ${esc(q[3])}</p>`; }); const s = store.get("reading", {}), k = READING.indexOf(t) + 1, prev = s[k]; s[k] = ok; store.set("reading", s); $("#res").innerHTML = `<h3>${bn(ok)}/${bn(t.q.length)}</h3>${prev != null ? `<p>আগেরবার ছিল ${bn(prev)}</p>` : ""}`; };
      stop = () => off();
    },
    writing(n) {
      const t = WRITING[n] || WRITING[0], id = WRITING.indexOf(t), key = "w" + id; let off = () => {}, sv;
      room.innerHTML = `${chips("writing", id)}<div class="two" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,360px),1fr))"><div><h2>${t.k}</h2><p lang="en" style="font-size:19px">${esc(t.p)}</p>${t.table ? `<table lang="en"><tbody>${t.table.map((r, i) => `<tr>${r.map((c) => (i ? `<td>${c}</td>` : `<th>${c}</th>`)).join("")}</tr>`).join("")}</tbody></table><p class="soft small">সংখ্যাগুলো অনুশীলনের জন্য বানানো।</p>` : ""}
        <h3 style="margin-top:24px">জমা দেওয়ার আগে</h3>${CHECK.map((c, i) => `<label class="row" style="min-height:44px;flex-wrap:nowrap"><input type="checkbox" id="c${i}">${c}</label>`).join("")}</div>
        <div><div class="row" style="justify-content:space-between;margin-bottom:12px"><span class="clock" id="ck">${mmss(t.min * 60)}</span><button class="btn btn-line" id="go">ঘড়ি চালু</button><b id="wc"></b></div><textarea class="big-t" id="tx" lang="en" aria-label="আপনার লেখা" placeholder="Write here"></textarea>
        <div class="row" style="margin-top:12px"><button class="btn btn-primary" id="send">শিক্ষককে WhatsApp-এ পাঠান</button><button class="btn btn-line" id="copy">কপি</button></div><p class="soft small" style="margin-top:10px">লেখা এই ব্রাউজারে নিজে থেকেই জমা থাকে।</p></div></div>`;
      const tx = $("#tx"), count = () => { const c = (tx.value.match(/[A-Za-z0-9][\w'’-]*/g) || []).length; $("#wc").textContent = `${bn(c)}/${bn(t.words)} শব্দ`; $("#wc").style.color = c >= t.words ? "#14532d" : ""; return c; };
      tx.value = store.get(key, ""); count(); tx.oninput = () => { count(); clearTimeout(sv); sv = setTimeout(() => store.set(key, tx.value), 400); };
      $("#go").onclick = (e) => { off(); off = timer($("#ck"), t.min * 60, () => toast("সময় শেষ, এবার ভুল খুঁজুন")); e.target.textContent = "আবার শুরু"; tx.focus(); };
      const copy = () => navigator.clipboard.writeText(`${t.k}\n${t.p}\n\n${tx.value}`);
      $("#copy").onclick = () => copy().then(() => toast("কপি হয়েছে"), () => toast("কপি করা যায়নি, লেখাটা বেছে কপি করুন"));
      $("#send").onclick = () => { if (count() < 20) return toast("আগে কিছু লিখুন"); if (tx.value.length > 1500) copy().catch(() => {}); open(wa(tx.value.length > 1500 ? `আসসালামু আলাইকুম, আমার ${t.k} লেখাটা দেখে দিন। (লেখা কপি করা আছে, নিচে পেস্ট করছি)` : `আসসালামু আলাইকুম, আমার ${t.k} লেখাটা দেখে দিন।\n\n${t.p}\n\n${tx.value}`), "_blank", "noopener"); };
      stop = () => { off(); clearTimeout(sv); store.set(key, tx.value); };
    },
    speaking(n) {
      const c = CUES[n] || CUES[0]; let off = () => {}, rec = null, url = "", phase = 0;
      room.innerHTML = `${chips("speaking", CUES.indexOf(c))}<div class="two"><div><div class="cue" lang="en"><h2>${esc(c[0])}</h2><p style="margin:0">You should say:</p><ul>${c[1].map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p style="margin:0">${esc(c[2])}</p></div>
        <div class="row" style="margin-top:18px"><span class="clock" id="ck">01:00</span><button class="btn btn-primary" id="go">১ মিনিট ভাবুন</button></div><p id="sn" role="status" class="soft" style="margin-top:10px">ভাবার সময় শেষ হলে নিজে থেকেই ২ মিনিটের রেকর্ডিং শুরু হবে।</p><div id="play"></div></div>
        <div><h3>Part 3-এর প্রশ্ন</h3><ul lang="en">${c[3].map((x) => `<li>${esc(x)}</li>`).join("")}</ul><h3 style="margin-top:28px">Part 1-এর প্রশ্ন</h3><ul lang="en">${PART1.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></div>`;
      const go = $("#go"), note = (t) => ($("#sn").textContent = t); let stream = null, dead = false;
      const talk = () => { phase = 2; go.textContent = "শেষ"; note(stream ? "রেকর্ড হচ্ছে, বলুন।" : "বলুন। মাইক্রোফোন নেই, তাই রেকর্ড হচ্ছে না।"); off(); off = timer($("#ck"), 120, finish);
        if (stream) { const bits = []; rec = new MediaRecorder(stream); rec.ondataavailable = (e) => bits.push(e.data); rec.onstop = () => { stream.getTracks().forEach((x) => x.stop()); stream = null; if (dead) return; if (url) URL.revokeObjectURL(url); url = URL.createObjectURL(new Blob(bits, { type: rec.mimeType })); $("#play").innerHTML = `<audio controls src="${url}" style="width:100%"></audio><p class="small soft">রেকর্ডিং কোথাও পাঠানো হয় না, পাতা বন্ধ করলে মুছে যায়। <a href="${url}" download="speaking-${n + 1}">নামিয়ে রাখুন</a></p>`; }; rec.start(); } };
      const finish = () => { off(); if (rec?.state === "recording") rec.stop(); phase = 0; go.textContent = "আবার করুন"; note("শুনে দেখুন: কোথায় থেমেছেন, কোন tense ভুল হয়েছে।"); };
      go.onclick = async () => { if (phase === 2) return finish(); if (phase === 1) return talk(); phase = 1; go.disabled = true; note("মাইক্রোফোনের অনুমতি দিন।"); try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch { stream = null; } if (dead) return stream?.getTracks().forEach((x) => x.stop()); go.disabled = false; go.textContent = "এখনই বলা শুরু"; note("কাগজে ৪টা পয়েন্ট লিখুন।"); off = timer($("#ck"), 60, talk); };
      stop = () => { dead = true; off(); if (rec?.state === "recording") rec.stop(); stream?.getTracks().forEach((x) => x.stop()); if (url) URL.revokeObjectURL(url); };
    },
    band() {
      const LT = [[39, 9], [37, 8.5], [35, 8], [32, 7.5], [30, 7], [26, 6.5], [23, 6], [18, 5.5], [16, 5], [13, 4.5], [10, 4]], RA = [[39, 9], [37, 8.5], [35, 8], [33, 7.5], [30, 7], [27, 6.5], [23, 6], [19, 5.5], [15, 5], [13, 4.5], [10, 4]], RG = [[40, 9], [39, 8.5], [37, 8], [36, 7.5], [34, 7], [32, 6.5], [30, 6], [27, 5.5], [23, 5], [19, 4.5], [15, 4]];
      const sel = (id, l) => `<label class="f">${l}<select id="${id}">${Array.from({ length: 17 }, (_, i) => 9 - i / 2).map((b) => `<option ${b === 6 ? "selected" : ""}>${b.toFixed(1)}</option>`).join("")}</select></label>`;
      room.innerHTML = `<div class="two"><div><h2>Overall band</h2><p>চার অংশের ব্যান্ড দিন। গড় করে কাছের আধা ব্যান্ডে নেওয়া হয়; ঠিক .25 বা .75 হলে উপরের দিকে যায়।</p><div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">${sel("bL", "Listening", "L")}${sel("bR", "Reading", "R")}${sel("bW", "Writing", "W")}${sel("bS", "Speaking", "S")}</div><p class="soft" style="margin:26px 0 0">Overall</p><div class="bandout" id="bo" aria-live="polite"></div><p id="ba" class="soft"></p></div>
        <div><h3 style="font-size:1.4rem">কয়টা ঠিক হলে কত ব্যান্ড</h3><p>৪০-এর মধ্যে কয়টা ঠিক হয়েছে লিখুন।</p><div class="row" style="flex-wrap:nowrap"><label class="f" style="flex:1">অংশ<select id="rt"><option value="L">Listening</option><option value="A">Reading, Academic</option><option value="G">Reading, General</option></select></label><label class="f" style="width:110px">ঠিক<input id="rn" type="number" min="0" max="40" value="28" inputmode="numeric"></label></div><p style="font-size:24px;font-weight:700;margin-top:16px" id="ro" aria-live="polite"></p><p class="soft small">এটা আনুমানিক। প্রতিটা প্রশ্নপত্রে সীমা একটু বদলায়।</p></div></div>`;
      const f = () => { const a = ["bL", "bR", "bW", "bS"].reduce((s, i) => s + +$("#" + i).value, 0) / 4; $("#bo").textContent = (Math.round(a * 2) / 2).toFixed(1); $("#ba").textContent = "গড় " + a; const v = +$("#rn").value, T = { L: LT, A: RA, G: RG }[$("#rt").value], hit = T.find((x) => v >= x[0]); $("#ro").textContent = $("#rn").value === "" || v < 0 || v > 40 ? "০ থেকে ৪০-এর মধ্যে দিন" : hit ? `প্রায় ${hit[1].toFixed(1)}` : "৪.০-এর নিচে"; };
      room.oninput = f; f();
    },
  };
  function speak(lines, rate = 0.9) {
    if (!("speechSynthesis" in window)) return toast("এই ব্রাউজারে অডিও চলে না");
    if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); return setTimeout(() => speak(lines, rate), 120); }   // cancel-এর পরপরই চালালে Chrome শব্দ ফেলে দেয়
    const vs = speechSynthesis.getVoices().filter((v) => /^en[-_]/i.test(v.lang)), good = [...vs.filter((v) => /GB/i.test(v.lang)), ...vs.filter((v) => /AU|US/i.test(v.lang))].filter((v) => !/novelty|Eddy|Flo|Grandma|Grandpa|Reed|Rocko|Sandy|Shelley|Bad News|Bells|Bubbles|Cellos|Zarvox|Trinoids|Whisper|Wobble|Boing|Jester|Organ|Superstar|Albert|Fred|Junior|Ralph|Kathy/i.test(v.name));
    [].concat(lines).forEach((l, i) => { const u = new SpeechSynthesisUtterance(l.trim()); u.lang = "en-GB"; u.onstart = () => $("#eq")?.classList.add("on"); u.onend = () => { if (!speechSynthesis.pending) $("#eq")?.classList.remove("on"); }; u.rate = rate; if (good.length) u.voice = good[i % 2 && good[1] ? 1 : 0]; if (i % 2 && !good[1]) u.pitch = 1.25; u.onerror = (e) => { $("#eq")?.classList.remove("on"); if (!/interrupted|canceled/.test(e.error)) toast("অডিও চালানো যায়নি, আবার চাপুন"); }; speechSynthesis.speak(u); });
  }
  window.speechSynthesis?.getVoices();
  let shut = false;      // এখন তালার পাতা দেখানো হচ্ছে কি না
  function route() {
    stop(); stop = () => {}; room.oninput = null; room.onclick = null;
    const [, id, n] = location.hash.match(/^#(\w+?)(?:-(\d+))?$/) || [], k = rooms[id] ? id : "vocab";
    $("#tabs").innerHTML = TABS.map(([h, t, ic]) => `<a href="#${h}" ${h === k ? 'aria-current="page"' : ""}>${icon(ic)}${t}</a>`).join("");
    $("#pth").textContent = TABS.find((t) => t[0] === k)[1]; room.classList.remove("in"); void room.offsetWidth; room.classList.add("in");
    $("#tabs [aria-current]").scrollIntoView({ block: "nearest", inline: "center" });
    const i = Math.max(0, (+n || 1) - 1);
    if ((shut = PAY.locked(k, i))) stop = PAY.panel(room, k, i, `<small>${k === "vocab" ? "শব্দের সেট" : TABS.find((t) => t[0] === k)[1]} ${bn(i + 1)}</small><span lang="en">${esc(names[k]()[i].replace(/^\d+\. /, ""))}</span>`, chips(k, i), route); else rooms[k](i);
  }
  addEventListener("hashchange", () => { route(); scrollTo(0, 0); }); addEventListener("pagehide", () => stop()); route();
  /* আগে খোলা থাকলে, বা অফিস access বদলালে তালার চিহ্ন মেলানো। খোলা সেটে লেখা চললে সেটা নষ্ট করে না */
  const marks = () => $$(".chips a", room).forEach((a) => { const m = a.hash.match(/^#(\w+)-(\d+)/); if (!m) return; const no = PAY.locked(m[1], m[2] - 1), e = $(".lk-i", a); if (no && !e) a.insertAdjacentHTML("afterbegin", icon("lock", "lk-i")); else if (!no && e) e.remove(); });
  PAY.ready()?.then(marks); PAY.onChange(() => (shut ? route() : marks()));
}
