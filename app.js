const WA = "923005315320";
const fmt = n => "PKR " + n.toLocaleString("en-PK");
const grid = document.getElementById("package-grid");
const has=(id)=>!!document.getElementById(id);

let currentCat = "umrah";
function renderPackages(cat) {
  if(!grid) return;
  currentCat = cat;
  document.querySelectorAll("#packages .tabs button").forEach(b => b.classList.toggle("active", b.dataset.filter === cat));
  let list = PACKAGES.filter(p => p.cat === cat);
  const sort = document.getElementById("sort-select").value;
  if (sort === "low") list = [...list].sort((a,b) => (a.price ?? Infinity) - (b.price ?? Infinity));
  if (sort === "high") list = [...list].sort((a,b) => (b.price ?? -1) - (a.price ?? -1));
  grid.innerHTML = list.map(p => `
    <article class="card">
      <span class="badge">${p.duration}</span>
      <h3>${p.title}</h3>
      ${p.price ? `<div class="price">${fmt(p.price)}</div>` : ""}
      <p class="price-note">${p.priceNote}</p>
      ${p.makkah ? `<p class="meta"><b>Hotel / Distance:</b> ${p.makkah}</p>` : ""}
      ${p.madinah ? `<p class="meta"><b>Hotel / Distance:</b> ${p.madinah}</p>` : ""}
      <p class="meta"><b>Transport / Shamil:</b> ${p.includes}</p>
      <a class="btn wa" target="_blank" rel="noopener"
         href="https://wa.me/${WA}?text=${encodeURIComponent("Assalamualaikum, mujhe is package ka final rate confirm karna hai: " + p.title + (p.price ? " (" + fmt(p.price) + ")" : ""))}">
         WhatsApp par Rate Confirm</a>
    </article>`).join("");
}
document.querySelectorAll("[data-filter]").forEach(el =>
  el.addEventListener("click", () => renderPackages(el.dataset.filter)));
if(grid) renderPackages("umrah");

// Compact 7-button menu panels
document.querySelectorAll("[data-menu]").forEach(btn => {
  btn.addEventListener("click", e => {
    e.stopPropagation();
    const panel = document.getElementById("panel-" + btn.dataset.menu);
    const wasOpen = panel.classList.contains("open");
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("open"));
    document.querySelectorAll("[data-menu]").forEach(b => b.setAttribute("aria-expanded", "false"));
    if (!wasOpen) { panel.classList.add("open"); btn.setAttribute("aria-expanded", "true"); }
  });
});
document.addEventListener("click", () =>
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("open")));
document.addEventListener("keydown", e => {
  if (e.key === "Escape") document.querySelectorAll(".panel").forEach(p => p.classList.remove("open"));
});

if(has("scholarship-grid")) document.getElementById("scholarship-grid").innerHTML = SCHOLARSHIPS.map(([t, b]) => `
  <article class="card"><h3>${t}</h3><p>${b}</p>
  <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent("Assalamualaikum, scholarship maloomat chahiye: " + t)}">WhatsApp par Poochhein</a></article>`).join("");

if(has("news-grid")) document.getElementById("news-grid").innerHTML = NEWS.map(n => `
  <article class="card"><span class="badge">${n.cat} · ${n.date}</span><h3>${n.title}</h3>
  <p>${n.body}</p><a href="${n.source}" target="_blank" rel="noopener">Source →</a></article>`).join("");

if(has("surah-list")) document.getElementById("surah-list").innerHTML = SURAHS.map(s => `<li>${s}</li>`).join("");

// Tasbeeh counter (Arabic + meaning + target)
const ZIKAR = [
  ["SubhanAllah", "سُبْحَانَ ٱللَّٰهِ", "Allah paak hai har aib se"],
  ["Alhamdulillah", "ٱلْحَمْدُ لِلَّٰهِ", "Tamam tareef Allah ke liye hai"],
  ["Allahu Akbar", "ٱللَّٰهُ أَكْبَرُ", "Allah sab se bara hai"],
  ["La ilaha illallah", "لَا إِلَٰهَ إِلَّا ٱللَّٰهُ", "Allah ke siwa koi mabood nahi"],
  ["Astaghfirullah", "أَسْتَغْفِرُ ٱللَّٰهَ", "Main Allah se maghfirat mangta hoon"],
  ["SubhanAllahi wa bihamdihi", "سُبْحَانَ ٱللَّٰهِ وَبِحَمْدِهِ", "Allah paak hai aur usi ki tareef hai"]
];
let zi = 0, count = 0, target = 33;
const wordEl = document.getElementById("zikar-word"), countEl = document.getElementById("counter");
function zikarUI() {
  if (!wordEl) return;
  wordEl.textContent = ZIKAR[zi][0];
  const ar = document.getElementById("zikar-arabic"); if (ar) ar.textContent = ZIKAR[zi][1];
  const mn = document.getElementById("zikar-meaning"); if (mn) mn.textContent = ZIKAR[zi][2];
  countEl.textContent = count;
  const tg = document.getElementById("counter-target");
  if (tg) tg.textContent = count >= target ? "Target poora ho gaya (" + target + ") — Agla Zikar dabayein" : "Target: " + target + " · baqi " + (target - count);
  const bar = document.getElementById("counter-bar");
  if (bar) bar.style.width = Math.min(100, count / target * 100) + "%";
}
if(has("count-btn")) document.getElementById("count-btn").onclick = () => {
  if (count < target) { count++; if (count === target && navigator.vibrate) navigator.vibrate(120); }
  zikarUI();
};
if(has("counter-reset")) document.getElementById("counter-reset").onclick = () => { count = 0; zikarUI(); };
if(has("zikar-next")) document.getElementById("zikar-next").onclick = () => {
  zi = (zi + 1) % ZIKAR.length; count = 0; zikarUI();
};
document.querySelectorAll("[data-target]").forEach(b => b.addEventListener("click", () => {
  target = +b.dataset.target; count = 0; zikarUI();
}));
zikarUI();

// Surah search (Quran Pak page)
const surahSearch = document.getElementById("surah-search");
if (surahSearch) surahSearch.addEventListener("input", () => {
  const q = surahSearch.value.trim().toLowerCase();
  let shown = 0;
  document.querySelectorAll("#surah-ol li").forEach((li, i) => {
    const hit = !q || li.textContent.toLowerCase().includes(q) || String(i + 1) === q;
    li.style.display = hit ? "" : "none"; if (hit) shown++;
  });
  const c = document.getElementById("surah-count");
  if (c) c.textContent = shown + " surah" + (shown === 1 ? "" : "s") + (q ? " mili" : "");
});

// Enquiry -> WhatsApp (no database in this public copy; see README)
if(has("enquiry-form")) document.getElementById("enquiry-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Assalamualaikum, enquiry:\nNaam: ${f.get("name")}\nMobile: ${f.get("phone")}\nService: ${f.get("service")}\nShehar: ${f.get("city") || "-"}\nMessage: ${f.get("message") || "-"}`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});

if(has("sort-select")) document.getElementById("sort-select").addEventListener("change", () => renderPackages(currentCat));

// Documents checklist
const DOCS = {
  umrah: ["Passport (kam az kam 6 maah valid)", "CNIC copy", "Passport size photos (white background)", "Vaccination card", "Family ke saath hon to B-Form / FRC (jahan relevant)"],
  china: ["Passport", "CNIC / B-Form", "Degree aur transcripts (attested jahan required)", "Passport size photos", "Medical / police certificate (jahan required)", "Bank statement / sponsor documents (jahan relevant)"],
  ticketing: ["Passport (kam az kam 6 maah valid)", "CNIC copy", "Valid visa (jis mulk ka ticket hai)", "Pehle ki travel history / purana passport (agar hai)"]
};
const DOC_LABEL = {umrah:"Umrah / Hajj", china:"China Scholarship", ticketing:"Ticketing"};
let docCat = "umrah";
function renderDocs() {
  if(!has("doc-list")) return;
  document.querySelectorAll("#doc-tabs button").forEach(b => b.classList.toggle("active", b.dataset.doc === docCat));
  document.getElementById("doc-list").innerHTML = DOCS[docCat].map((d,i) =>
    `<label class="doc-item"><input type="checkbox" data-i="${i}"> ${d}</label>`).join("");
  document.querySelectorAll("#doc-list input").forEach(c => c.addEventListener("change", updateDocs));
  updateDocs();
}
function updateDocs() {
  const boxes = [...document.querySelectorAll("#doc-list input")];
  const done = boxes.filter(b => b.checked).map(b => DOCS[docCat][+b.dataset.i]);
  const pct = boxes.length ? Math.round(done.length / boxes.length * 100) : 0;
  document.getElementById("doc-progress").textContent = pct + "% (" + done.length + "/" + boxes.length + ")";
  document.getElementById("doc-bar").style.width = pct + "%";
  const pending = DOCS[docCat].filter(d => !done.includes(d));
  const text = "Assalamualaikum, " + DOC_LABEL[docCat] + " documents checklist:\nTayyar: " + (done.join(", ") || "abhi koi nahi") + "\nBaqi: " + (pending.join(", ") || "koi nahi") + "\nFinal list confirm kar dein.";
  document.getElementById("doc-wa").href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(text);
}
document.querySelectorAll("#doc-tabs button").forEach(b =>
  b.addEventListener("click", () => { docCat = b.dataset.doc; renderDocs(); }));
if(has("doc-list")) renderDocs();

// Budget calculator (estimate only)
const calcSel = document.getElementById("calc-package");
if(calcSel) calcSel.innerHTML = PACKAGES.filter(p => p.price).map((p,i) =>
  `<option value="${PACKAGES.indexOf(p)}">${p.title} — ${fmt(p.price)}</option>`).join("");
function updateCalc() {
  if(!calcSel) return;
  const p = PACKAGES[+calcSel.value];
  const persons = Math.max(1, Math.min(50, +document.getElementById("calc-persons").value || 1));
  const total = p.price * persons;
  document.getElementById("calc-total").textContent = fmt(total) + " (estimate)";
  document.getElementById("calc-note").textContent = p.title + " · " + fmt(p.price) + " per person × " + persons + " afraad. Ye estimate hai, final rate WhatsApp par confirm karein.";
  document.getElementById("calc-wa").href = "https://wa.me/" + WA + "?text=" +
    encodeURIComponent("Assalamualaikum, budget estimate confirm karna hai: " + p.title + ", " + persons + " afraad, estimate " + fmt(total) + ". Final rate bata dein.");
}
if(calcSel){calcSel.addEventListener("change", updateCalc);document.getElementById("calc-persons").addEventListener("input", updateCalc);updateCalc();}

// Speed/data saving: videos play only while visible on screen.
// Paused when scrolled past or the tab is hidden; no autoplay at all
// when the visitor prefers reduced motion or has data-saver on.
(function () {
  const videos = [...document.querySelectorAll("video[autoplay]")];
  if (!videos.length) return;
  const noAutoplay =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    (navigator.connection && navigator.connection.saveData);
  if (noAutoplay) {
    videos.forEach(v => { v.removeAttribute("autoplay"); v.pause(); });
    return;
  }
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting && !document.hidden) e.target.play().catch(() => {});
      else e.target.pause();
    });
  }, { threshold: 0.15 });
  videos.forEach(v => io.observe(v));
  document.addEventListener("visibilitychange", () => {
    videos.forEach(v => {
      if (document.hidden) v.pause();
      else {
        const r = v.getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) v.play().catch(() => {});
      }
    });
  });
})();
