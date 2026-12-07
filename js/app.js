(() => {
  "use strict";

  const WEEKS = window.PREGNANCY_WEEKS || [];
  const MONTHS = window.PREGNANCY_MONTHS || [];
  const STAGES = window.BABY_STAGES || [];
  const JOURNEY = window.JOURNEY_DEFAULTS || [];
  const TIPS = window.PARENT_TIPS || [];

  const KEY = "littlebird.v1";
  const DAY = 86400000;
  const $ = (s, el = document) => el.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const list = (arr) => (arr && arr.length ? `<ul>${arr.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>` : "");

  // ---------- state ----------
  const defaults = { name: "", lmp: "", due: "", birth: "", done: {}, custom: [], filter: "upcoming", week: null, stage: null, pView: "week" };
  let state;
  try { state = { ...defaults, ...JSON.parse(localStorage.getItem(KEY) || "{}") }; } catch { state = { ...defaults }; }
  const save = () => localStorage.setItem(KEY, JSON.stringify(state));

  const parseDate = (s) => { if (!s) return null; const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const today = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const addMonths = (d, n) => { const r = new Date(d.getFullYear(), d.getMonth() + n, 1); r.setDate(Math.min(d.getDate(), new Date(r.getFullYear(), r.getMonth() + 1, 0).getDate())); return r; };
  const fmt = (d) => d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  // Date range "Mar 3 – 31, 2027" / "Mar 3 – Apr 2, 2027" / "Dec 28, 2026 – Jan 9, 2027"
  const fmtRange = (a, b) => {
    if (a.getFullYear() !== b.getFullYear()) return `${fmt(a)} – ${fmt(b)}`;
    const md = { month: "short", day: "numeric" };
    const end = a.getMonth() === b.getMonth() ? b.getDate() : b.toLocaleDateString(undefined, md);
    return `${a.toLocaleDateString(undefined, md)} – ${end}, ${b.getFullYear()}`;
  };
  // Day 1 = first day of the last menstrual period; due date is Day 1 + 280 days.
  const LMP_TO_DUE = 280;
  const babyName = () => state.name.trim() || "Baby";

  // ---------- derived status ----------
  function status() {
    const due = parseDate(state.due), birth = parseDate(state.birth), t = today();
    if (birth && birth <= t) {
      const months = monthsBetween(birth, t);
      return { mode: "born", birth, months, days: Math.round((t - birth) / DAY) };
    }
    if (due) {
      const daysLeft = Math.round((due - t) / DAY);
      const gestDays = 280 - daysLeft;
      if (gestDays > 300) { // well past due and no birth date — assume baby is here
        return { mode: "born", birth: due, months: monthsBetween(due, t), days: Math.round((t - due) / DAY), assumed: true };
      }
      const week = Math.max(0, Math.floor(gestDays / 7));
      return { mode: "pregnant", due, daysLeft, gestDays, week, day: gestDays % 7 };
    }
    return { mode: "none" };
  }
  function monthsBetween(a, b) {
    let m = (b.getFullYear() - a.getFullYear()) * 12 + (b.getMonth() - a.getMonth());
    if (b.getDate() < a.getDate()) m--;
    return Math.max(0, m);
  }
  const weekData = (w) => WEEKS.find((x) => x.week === w);
  const clampWeek = (w) => Math.min(40, Math.max(4, w));
  const stageFor = (months) => { let s = STAGES[0]; for (const x of STAGES) if (x.month <= months) s = x; return s; };
  const ageLabel = (st) => {
    if (st.days < 14) return `${st.days} day${st.days === 1 ? "" : "s"} old`;
    if (st.months < 1) return `${Math.floor(st.days / 7)} weeks old`;
    if (st.months < 24) return `${st.months} month${st.months === 1 ? "" : "s"} old`;
    const y = Math.floor(st.months / 12), m = st.months % 12;
    return `${y} year${y > 1 ? "s" : ""}${m ? `, ${m} month${m > 1 ? "s" : ""}` : ""} old`;
  };

  // ---------- journey ----------
  function journeyItems() {
    const due = parseDate(state.due), birth = parseDate(state.birth);
    const items = JOURNEY.map((j) => {
      const base = (j.phase === "baby" || j.phase === "toddler") && birth ? birth : due;
      if (!base) return { ...j, date: null, end: null };
      // After birth, offsets of 9+ weeks are month/year milestones: use calendar months so birthdays land on the birthday.
      const at = (w) => (w >= 9 ? addMonths(base, Math.round(w / 4.345)) : addDays(base, Math.round(w * 7)));
      return j.range ? { ...j, date: at(j.range[0]), end: at(j.range[1]) } : { ...j, date: at(j.offsetWeeks), end: null };
    });
    for (const c of state.custom) items.push({ ...c, phase: "custom", emoji: "⭐", date: parseDate(c.date), offsetWeeks: offsetFor(c.date) });
    items.sort((a, b) => (a.date && b.date ? a.date - b.date : a.offsetWeeks - b.offsetWeeks));
    return items;
  }
  function offsetFor(dateStr) {
    const due = parseDate(state.due), d = parseDate(dateStr);
    return due && d ? (d - due) / DAY / 7 : 0;
  }
  // Relative age for a weeks-from-due/birth offset, e.g. "Week 26", "3 weeks old", "7 months old".
  function relLabel(w) {
    if (w < 0) return `${40 + w}`;
    if (w < 1) { const d = Math.round(w * 7); return `${d} day${d === 1 ? "" : "s"} old`; }
    if (w < 9) return `${Math.round(w)} week${Math.round(w) === 1 ? "" : "s"} old`;
    const m = Math.round(w / 4.345);
    return m < 24 ? `${m} months old` : `${Math.round(m / 12 * 2) / 2} years old`;
  }
  function whenLabel(it) {
    let rel = "";
    if (it.phase !== "custom") {
      if (it.id === "j-due-date") rel = "Full term: weeks 37–42";
      else if (it.range) {
        const [a, b] = it.range;
        if (b <= 0) rel = `Weeks ${40 + a}–${40 + b}`;
        else {
          const ra = relLabel(a), rb = relLabel(b);
          const [na, ua] = ra.split(/ (.+)/), [nb, ub] = rb.split(/ (.+)/);
          const unit = (u) => u.replace(/s old$/, " old");
          rel = unit(ua) === unit(ub) ? `${na}–${nb} ${ub}` : `${ra} – ${rb}`;
        }
      } else if (it.offsetWeeks < 0) rel = `Week ${40 + it.offsetWeeks}`;
      else if (it.offsetWeeks === 0) rel = "Due date";
      else rel = relLabel(it.offsetWeeks);
    }
    const date = it.date ? (it.end ? fmtRange(it.date, it.end) : fmt(it.date)) : "";
    return [date, rel].filter(Boolean).join(" · ");
  }

  let editingDates = false;
  function datesEditor() {
    const lmp = state.due ? iso(addDays(parseDate(state.due), -LMP_TO_DUE)) : state.lmp;
    return `<form class="due-form" id="datesForm">
      <div class="due-grid">
        <label>Day 1 <span class="muted">(first day of last period)</span><input type="date" id="edLmp" value="${esc(lmp)}" required></label>
        <label>Due date<input type="date" id="edDue" value="${esc(state.due)}" required></label>
      </div>
      <div class="due-row"><button class="btn small">Save</button><button type="button" class="btn small ghost" data-action="cancel-dates">Cancel</button></div>
      <p class="hint">Change either one and the other follows (due = Day 1 + 280 days). Your week and every Journey date update when you save.</p>
    </form>`;
  }
  function heroCard() {
    const st = status();
    if (st.mode === "none") {
      return `<section class="card hero"><div class="big-emoji">🪺</div><div>
        <div class="kicker">Welcome</div>
        <h2>Let's build your journey</h2>
        <p class="muted">Enter Day 1 (the first day of your last period) or your due date, and Little Bird turns the plan below into real dates — appointments, scans, prep, and baby's first three years.</p>
        <button class="btn" data-action="settings">Set Day 1</button></div></section>`;
    }
    if (st.mode === "pregnant") {
      const w = weekData(clampWeek(st.week));
      const pct = Math.min(100, Math.max(0, (st.gestDays / 280) * 100));
      const tri = st.week < 14 ? 1 : st.week < 28 ? 2 : 3;
      const left = st.daysLeft >= 0 ? `<b>${st.daysLeft}</b> days to go` : `<b>${-st.daysLeft}</b> days past due`;
      return `<section class="card hero"><div class="big-emoji">${w ? w.emoji : "🌱"}</div><div>
        <div class="kicker">Week ${st.week}${st.day ? ` + ${st.day}d` : ""} · Trimester ${tri}</div>
        <h2>${esc(babyName())} is about the size of ${w ? `a ${esc(w.size)}` : "a tiny seed"}</h2>
        <div class="stats"><span>Day <b>${st.gestDays + 1}</b> of 280</span>${left}<span>Day 1 <b>${fmt(addDays(st.due, -LMP_TO_DUE))}</b> <button class="link-btn" data-action="edit-dates" data-field="lmp">Change</button></span><span>Due <b>${fmt(st.due)}</b> <button class="link-btn" data-action="edit-dates" data-field="due">Change</button></span>${w && w.lengthCm ? `<span>~<b>${w.lengthCm} cm</b></span>` : ""}${w && w.weightG ? `<span>~<b>${w.weightG >= 1000 ? (w.weightG / 1000).toFixed(1) + " kg" : w.weightG + " g"}</b></span>` : ""}</div>
        ${editingDates ? datesEditor() : ""}
        <div class="progress"><span style="width:${pct}%"></span></div>
        <p style="margin-top:.6rem"><button class="btn small ghost" data-goto="pregnancy" data-week="${clampWeek(st.week)}">See this week →</button></p></div></section>`;
    }
    const s = stageFor(st.months);
    return `<section class="card hero"><div class="big-emoji">${s ? s.emoji : "👶"}</div><div>
      <div class="kicker">${esc(babyName())} is ${ageLabel(st)}</div>
      <h2>${s ? esc(s.label) : "Hello, little one"}</h2>
      ${s ? `<p class="muted">${esc(s.summary)}</p>` : ""}
      ${st.assumed ? `<p class="hint">Using your due date as the birthday — add the real birth date in settings.</p>` : ""}
      <button class="btn small ghost" data-goto="baby" data-stage="${s ? s.id : ""}">Milestones & activities →</button></div></section>`;
  }

  function renderJourney() {
    const t = today();
    const items = journeyItems();
    const f = state.filter;
    const shown = items.filter((it) => {
      if (f === "all") return true;
      if (f === "upcoming") return !state.done[it.id] && (!it.date || (it.end || addDays(it.date, 14)) >= t);
      if (f === "done") return state.done[it.id];
      return it.phase === f || (f === "baby" && it.phase === "birth");
    });
    const doneCount = items.filter((i) => state.done[i.id]).length;
    let nowPlaced = !parseDate(state.due);
    const rows = shown.map((it) => {
      let marker = "";
      if (!nowPlaced && it.date && it.date > t) { nowPlaced = true; marker = `<li class="now-marker">▼ You are here · ${fmt(t)}</li>`; }
      const isNow = !state.done[it.id] && it.date && (it.end ? it.date <= t && t <= it.end : Math.abs(it.date - t) <= 7 * DAY);
      return `${marker}<li class="tl-item${state.done[it.id] ? " done" : ""}${isNow ? " now" : ""}" data-phase="${it.phase}">
        <div class="tl-dot">${it.emoji || "•"}</div>
        <div class="tl-body">
          <label class="tl-head"><input type="checkbox" data-done="${esc(it.id)}" ${state.done[it.id] ? "checked" : ""}>
            <span><span class="tl-title">${esc(it.title)}</span><br><span class="tl-when">${esc(whenLabel(it))}</span></span>
            ${it.phase === "custom" ? `<button class="tl-del" data-del="${esc(it.id)}" aria-label="Remove">✕</button>` : ""}
          </label>
          ${it.detail ? `<p class="tl-detail">${esc(it.detail)}</p>` : ""}
        </div></li>`;
    }).join("");
    const chips = [["upcoming", "Upcoming"], ["all", "All"], ["pregnancy", "Pregnancy"], ["baby", "Baby"], ["toddler", "Toddler"], ["custom", "Mine"], ["done", "Done"]]
      .map(([k, l]) => `<button class="chip${f === k ? " on" : ""}" data-filter="${k}">${l}</button>`).join("");
    return `${heroCard()}
      <section class="card">
        <h3>Your journey <span class="muted" style="font-weight:400;font-size:.9rem">· ${doneCount}/${items.length} done</span></h3>
        <div class="filters">${chips}</div>
        <ol class="timeline">${rows || `<li class="muted" style="margin-left:52px">Nothing here yet.</li>`}</ol>
      </section>
      <section class="card">
        <h3>Add your own milestone</h3>
        <form class="add-form" id="addForm">
          <input type="text" id="addTitle" placeholder="e.g. Baby shower, first swim…" required maxlength="80">
          <input type="date" id="addDate" required>
          <button class="btn">Add</button>
        </form>
      </section>`;
  }

  // ---------- pregnancy ----------
  // Calendar dates for gestational weeks, anchored on the due date (same math as the hero card:
  // week w = days [w*7, w*7+6] after Day 1, Day 1 = due − 280).
  const TRIMESTERS = [[1, 1, 13], [2, 14, 27], [3, 28, 40]];
  const dueDate = () => parseDate(state.due);
  const weekStart = (w, due = dueDate()) => addDays(due, -LMP_TO_DUE + w * 7);
  const weekEnd = (w, due = dueDate()) => addDays(due, -LMP_TO_DUE + w * 7 + 6);
  // Range from the start of week a to the end of week b; week 1 starts on Day 1 itself.
  const spanRange = (a, b, due = dueDate()) => fmtRange(a <= 1 ? addDays(due, -LMP_TO_DUE) : weekStart(a, due), weekEnd(b, due));
  const shortDate = (d) => d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  function weekRel(w, due = dueDate()) {
    const n = w - Math.floor(Math.round((today() - addDays(due, -LMP_TO_DUE)) / DAY) / 7);
    if (n === 0) return "this week";
    if (n === 1) return "next week";
    if (n === -1) return "last week";
    return n > 0 ? `in ${n} weeks` : `${-n} weeks ago`;
  }
  function pregnancyHeader(curWeek) {
    const due = dueDate();
    if (!due) return `<p class="hint preg-nodates">Set Day 1 or your due date to see your dates. <button class="link-btn" data-action="settings">Set dates</button></p>`;
    const curTri = curWeek ? TRIMESTERS.find(([, a, b]) => curWeek >= a && curWeek <= b)[0] : null;
    const tris = TRIMESTERS.map(([t, a, b]) => `<span class="tri t${t}${t === curTri ? " cur" : ""}">T${t} <b>${spanRange(a, b, due)}</b></span>`).join("");
    return `<div class="stats preg-tris">${tris}<span class="tri-due">Due <b>${fmt(due)}</b></span></div>`;
  }
  function renderPregnancy() {
    const st = status();
    const cur = st.mode === "pregnant" ? clampWeek(st.week) : null;
    const due = dueDate();
    if (state.pView === "month") return pregnancyMonths(cur);
    const w = clampWeek(state.week || cur || 4);
    const d = weekData(w);
    const strip = WEEKS.map((x) => {
      const tip = due ? ` title="Week ${x.week} · ${fmtRange(weekStart(x.week, due), weekEnd(x.week, due))}"` : "";
      const small = due ? `<small>${shortDate(weekStart(x.week, due))}</small>` : "";
      return `<button class="t${x.trimester}${x.week === w ? " sel" : ""}${x.week === cur ? " cur" : ""}" data-week="${x.week}"${tip}>${x.week}${small}</button>`;
    }).join("");
    if (!d) return `<section class="card"><p>Pregnancy data is loading…</p></section>`;
    const weight = d.weightG ? (d.weightG >= 1000 ? `${(d.weightG / 1000).toFixed(2)} kg` : `${d.weightG} g`) : "under 1 g";
    const dates = due ? `<div class="week-dates">${fmtRange(weekStart(d.week, due), weekEnd(d.week, due))} <span class="muted">· ${weekRel(d.week, due)}</span></div>` : "";
    return `${segPView()}${pregnancyHeader(cur)}
      <div class="week-strip${due ? " dated" : ""}" id="weekStrip">${strip}</div>
      <section class="card size-card">
        <div class="kicker muted">Week ${d.week} · Trimester ${d.trimester}${cur === d.week && !due ? " · this week" : ""}</div>
        ${dates}
        <div class="big">${d.emoji}</div>
        <div class="size-name">${esc(d.size)}</div>
        <div class="stats" style="justify-content:center"><span>Length <b>~${d.lengthCm} cm</b></span><span>Weight <b>~${weight}</b></span></div>
      </section>
      <div class="grid2">
        <section class="card"><h3>👶 Baby this week</h3>${list(d.baby)}</section>
        <section class="card"><h3>🤰 Your body</h3>${list(d.body)}</section>
        <section class="card"><h3>💡 Tips</h3>${list(d.tips)}</section>
        ${d.checklist && d.checklist.length ? `<section class="card"><h3>✅ To do</h3><ul class="checklist">${d.checklist.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></section>` : ""}
      </div>
      <div class="nav-row">
        <button class="btn ghost" data-week="${w - 1}" ${w <= 4 ? "disabled" : ""}>← Week ${w - 1}</button>
        <button class="btn ghost" data-week="${w + 1}" ${w >= 40 ? "disabled" : ""}>Week ${w + 1} →</button>
      </div>`;
  }
  function segPView() {
    return `<div class="seg"><button data-pview="week" class="${state.pView === "week" ? "on" : ""}">By week</button><button data-pview="month" class="${state.pView === "month" ? "on" : ""}">By month</button></div>`;
  }
  function pregnancyMonths(curWeek) {
    const curMonth = curWeek ? Math.min(9, Math.ceil((curWeek + 0.01) / 4.45)) : null;
    const due = dueDate();
    return `${segPView()}${pregnancyHeader(curWeek)}${MONTHS.map((m) => {
      const [a, b] = String(m.weeks).split("-").map(Number);
      const range = due && a && b ? ` · ${spanRange(a, b, due)}` : "";
      return `<section class="card"${m.month === curMonth ? ' style="border-color:var(--accent)"' : ""}>
      <div class="kicker muted">Weeks ${esc(String(m.weeks).replace("-", "–"))}${range}${m.month === curMonth ? " · you are here" : ""}</div>
      <h3>${esc(m.title)}</h3><p>${esc(m.summary)}</p>${list(m.highlights)}</section>`;
    }).join("")}`;
  }

  // ---------- baby ----------
  function renderBaby() {
    const st = status();
    const curStage = st.mode === "born" ? stageFor(st.months) : null;
    const s = STAGES.find((x) => x.id === state.stage) || curStage || STAGES[0];
    if (!s) return `<section class="card"><p>Milestone data is loading…</p></section>`;
    const strip = STAGES.map((x) => `<button data-stage="${x.id}" class="${x.id === s.id ? "sel" : ""}${curStage && x.id === curStage.id ? " cur" : ""}">${x.emoji} ${x.month < 1 ? "Newborn" : x.month < 24 ? x.month + " mo" : x.month / 12 + " yr" + (x.month % 12 ? "" : "")}</button>`).join("");
    const i = STAGES.indexOf(s);
    const ms = s.milestones || {};
    const area = (k, label, icon) => (ms[k] && ms[k].length ? `<div class="ms"><h4>${icon} ${label}</h4>${list(ms[k])}</div>` : "");
    return `<div class="stage-strip" id="stageStrip">${strip}</div>
      <section class="card hero"><div class="big-emoji">${s.emoji}</div><div>
        ${curStage && curStage.id === s.id ? `<div class="kicker">${esc(babyName())} is here</div>` : ""}
        <h2>${esc(s.label)}</h2><p class="muted">${esc(s.summary)}</p></div></section>
      <section class="card"><h3>🎯 Milestones</h3><p class="hint">What most children do by this age. Every baby has their own pace.</p>
        <div class="ms-grid">${area("motor", "Movement", "🤸")}${area("language", "Language", "🗣️")}${area("social", "Social & emotional", "🤗")}${area("cognitive", "Thinking & learning", "🧠")}</div></section>
      <section class="card"><h3>🧸 How to teach & play</h3><div class="teach">
        ${(s.teach || []).map((t) => `<div class="teach-item"><b>${esc(t.title)}</b><p style="margin:.15rem 0">${esc(t.how)}</p><div class="why">Why: ${esc(t.why)}</div></div>`).join("")}
      </div></section>
      <div class="grid2">
        <section class="card"><h3>💡 Tips for this stage</h3>${list(s.tips)}</section>
        <section class="card flag"><h3>🩺 Talk to your pediatrician if…</h3>${list(s.redFlags)}</section>
      </div>
      <div class="nav-row">
        <button class="btn ghost" data-stage="${STAGES[i - 1] ? STAGES[i - 1].id : ""}" ${i <= 0 ? "disabled" : ""}>← Earlier</button>
        <button class="btn ghost" data-stage="${STAGES[i + 1] ? STAGES[i + 1].id : ""}" ${i >= STAGES.length - 1 ? "disabled" : ""}>Later →</button>
      </div>`;
  }

  // ---------- tips ----------
  let tipQuery = "";
  function renderTips() {
    const q = tipQuery.toLowerCase();
    const cats = TIPS.map((c) => {
      const tips = q ? c.tips.filter((t) => t.toLowerCase().includes(q) || c.title.toLowerCase().includes(q)) : c.tips;
      return tips.length ? `<details class="tip"${q ? " open" : ""}><summary><span>${c.emoji}</span>${esc(c.title)} <span class="muted" style="font-weight:400">· ${tips.length}</span></summary>
        <div class="inner">${c.intro ? `<p class="muted">${esc(c.intro)}</p>` : ""}${list(tips)}</div></details>` : "";
    }).join("");
    return `<input type="search" class="search" id="tipSearch" placeholder="Search tips (sleep, fever, car seat…)" value="${esc(tipQuery)}">
      <div id="tipList">${cats || `<p class="muted">No tips match “${esc(tipQuery)}”.</p>`}</div>`;
  }

  // ---------- routing / render ----------
  const views = { journey: renderJourney, pregnancy: renderPregnancy, baby: renderBaby, tips: renderTips };
  let tab = (location.hash.slice(1) in views) ? location.hash.slice(1) : "journey";

  function render(keepScroll) {
    const y = window.scrollY;
    document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.tab === tab));
    $("#app").innerHTML = views[tab]();
    const sel = $("#weekStrip .sel, #stageStrip .sel");
    if (sel) sel.scrollIntoView({ block: "nearest", inline: "center" });
    window.scrollTo(0, keepScroll ? y : 0);
  }
  function go(t) { tab = t; history.replaceState(null, "", "#" + t); render(); }

  document.querySelector(".tabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tab]"); if (b) go(b.dataset.tab);
  });

  $("#app").addEventListener("click", (e) => {
    const el = e.target.closest("button, [data-goto]"); if (!el) return;
    const d = el.dataset;
    if (d.action === "settings") return openSettings();
    if (d.action === "edit-dates") { editingDates = true; render(true); const i = $(d.field === "lmp" ? "#edLmp" : "#edDue"); if (i) i.focus(); return; }
    if (d.action === "cancel-dates") { editingDates = false; return render(true); }
    if (d.goto) {
      if (d.week) state.week = +d.week;
      if (d.stage) state.stage = d.stage;
      save(); return go(d.goto);
    }
    if (d.filter) { state.filter = d.filter; save(); return render(true); }
    if (d.pview) { state.pView = d.pview; save(); return render(true); }
    if (d.week) { state.week = clampWeek(+d.week); save(); return render(el.closest(".week-strip") != null); }
    if (d.stage) { state.stage = d.stage; save(); return render(el.closest(".stage-strip") != null); }
    if (d.del) { e.preventDefault(); state.custom = state.custom.filter((c) => c.id !== d.del); delete state.done[d.del]; save(); return render(true); }
  });
  $("#app").addEventListener("change", (e) => {
    const id = e.target.dataset && e.target.dataset.done;
    if (id) { if (e.target.checked) state.done[id] = true; else delete state.done[id]; save(); render(true); }
  });
  $("#app").addEventListener("submit", (e) => {
    if (e.target.id === "datesForm") {
      e.preventDefault();
      const d = parseDate($("#edDue").value);
      if (!d) return;
      setDue(iso(d));
      editingDates = false;
      return render(true);
    }
    if (e.target.id !== "addForm") return;
    e.preventDefault();
    const title = $("#addTitle").value.trim(), date = $("#addDate").value;
    if (!title || !date) return;
    state.custom.push({ id: "c-" + Date.now().toString(36), title, date });
    if (state.filter === "done") state.filter = "all";
    save(); render(true);
  });
  $("#app").addEventListener("input", (e) => {
    if (e.target.id === "edLmp" || e.target.id === "edDue") {
      const d = parseDate(e.target.value); if (!d) return;
      if (e.target.id === "edLmp") $("#edDue").value = iso(addDays(d, LMP_TO_DUE));
      else $("#edLmp").value = iso(addDays(d, -LMP_TO_DUE));
      return;
    }
    if (e.target.id !== "tipSearch") return;
    tipQuery = e.target.value;
    const pos = e.target.selectionStart;
    render(true);
    const s = $("#tipSearch"); s.focus(); s.setSelectionRange(pos, pos);
  });

  // Due date is the anchor; Day 1 always follows it (Day 1 = due - 280 days).
  function setDue(dueIso) {
    state.due = dueIso;
    state.lmp = iso(addDays(parseDate(dueIso), -LMP_TO_DUE));
    state.week = null;
    save();
  }

  // ---------- settings ----------
  const dlg = $("#settings");
  function openSettings() {
    $("#sName").value = state.name; $("#sLmp").value = state.lmp || (state.due ? iso(addDays(parseDate(state.due), -LMP_TO_DUE)) : ""); $("#sDue").value = state.due; $("#sBirth").value = state.birth;
    dlg.showModal();
  }
  $("#settingsBtn").addEventListener("click", openSettings);
  $("#sLmp").addEventListener("input", (e) => { const d = parseDate(e.target.value); if (d) $("#sDue").value = iso(addDays(d, LMP_TO_DUE)); });
  $("#sDue").addEventListener("input", (e) => { const d = parseDate(e.target.value); if (d) $("#sLmp").value = iso(addDays(d, -LMP_TO_DUE)); });
  dlg.addEventListener("close", () => {
    if (dlg.returnValue !== "save") return;
    state.name = $("#sName").value; state.lmp = $("#sLmp").value; state.due = $("#sDue").value;
    if (state.lmp && !state.due) state.due = iso(addDays(parseDate(state.lmp), LMP_TO_DUE)); state.birth = $("#sBirth").value;
    state.week = null; state.stage = null;
    if (state.birth && !state.due) state.due = state.birth;
    save(); render();
  });
  $("#resetAll").addEventListener("click", () => {
    if (!confirm("Erase your dates, checkmarks and custom milestones on this device?")) return;
    localStorage.removeItem(KEY); state = { ...defaults }; dlg.close(); render();
  });

  window.addEventListener("hashchange", () => { const h = location.hash.slice(1); if (h in views && h !== tab) { tab = h; render(); } });
  render();
})();
