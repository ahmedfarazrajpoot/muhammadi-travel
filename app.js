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

if(has("surah-list")) document.getElementById("surah-list").innerHTML = SURAHS.map((s,i) => `<li><a href="/quran-pak#surah-${i+1}">${s} — parhein →</a></li>`).join("");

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

// Quran Pak reader (in-site, lazy per surah)
const SURAHS_META = [[1,"Al-Faatiha","سُورَةُ ٱلْفَاتِحَةِ",7,"Meccan","The Opening"],[2,"Al-Baqara","سُورَةُ البَقَرَةِ",286,"Medinan","The Cow"],[3,"Aal-i-Imraan","سُورَةُ آلِ عِمۡرَانَ",200,"Medinan","The Family of Imraan"],[4,"An-Nisaa","سُورَةُ النِّسَاءِ",176,"Medinan","The Women"],[5,"Al-Maaida","سُورَةُ المَائـِدَةِ",120,"Medinan","The Table"],[6,"Al-An'aam","سُورَةُ الأَنۡعَامِ",165,"Meccan","The Cattle"],[7,"Al-A'raaf","سُورَةُ الأَعۡرَافِ",206,"Meccan","The Heights"],[8,"Al-Anfaal","سُورَةُ الأَنفَالِ",75,"Medinan","The Spoils of War"],[9,"At-Tawba","سُورَةُ التَّوۡبَةِ",129,"Medinan","The Repentance"],[10,"Yunus","سُورَةُ يُونُسَ",109,"Meccan","Jonas"],[11,"Hud","سُورَةُ هُودٍ",123,"Meccan","Hud"],[12,"Yusuf","سُورَةُ يُوسُفَ",111,"Meccan","Joseph"],[13,"Ar-Ra'd","سُورَةُ الرَّعۡدِ",43,"Medinan","The Thunder"],[14,"Ibrahim","سُورَةُ إِبۡرَاهِيمَ",52,"Meccan","Abraham"],[15,"Al-Hijr","سُورَةُ الحِجۡرِ",99,"Meccan","The Rock"],[16,"An-Nahl","سُورَةُ النَّحۡلِ",128,"Meccan","The Bee"],[17,"Al-Israa","سُورَةُ الإِسۡرَاءِ",111,"Meccan","The Night Journey"],[18,"Al-Kahf","سُورَةُ الكَهۡفِ",110,"Meccan","The Cave"],[19,"Maryam","سُورَةُ مَرۡيَمَ",98,"Meccan","Mary"],[20,"Taa-Haa","سُورَةُ طه",135,"Meccan","Taa-Haa"],[21,"Al-Anbiyaa","سُورَةُ الأَنبِيَاءِ",112,"Meccan","The Prophets"],[22,"Al-Hajj","سُورَةُ الحَجِّ",78,"Medinan","The Pilgrimage"],[23,"Al-Muminoon","سُورَةُ المُؤۡمِنُونَ",118,"Meccan","The Believers"],[24,"An-Noor","سُورَةُ النُّورِ",64,"Medinan","The Light"],[25,"Al-Furqaan","سُورَةُ الفُرۡقَانِ",77,"Meccan","The Criterion"],[26,"Ash-Shu'araa","سُورَةُ الشُّعَرَاءِ",227,"Meccan","The Poets"],[27,"An-Naml","سُورَةُ النَّمۡلِ",93,"Meccan","The Ant"],[28,"Al-Qasas","سُورَةُ القَصَصِ",88,"Meccan","The Stories"],[29,"Al-Ankaboot","سُورَةُ العَنكَبُوتِ",69,"Meccan","The Spider"],[30,"Ar-Room","سُورَةُ الرُّومِ",60,"Meccan","The Romans"],[31,"Luqman","سُورَةُ لُقۡمَانَ",34,"Meccan","Luqman"],[32,"As-Sajda","سُورَةُ السَّجۡدَةِ",30,"Meccan","The Prostration"],[33,"Al-Ahzaab","سُورَةُ الأَحۡزَابِ",73,"Medinan","The Clans"],[34,"Saba","سُورَةُ سَبَإٍ",54,"Meccan","Sheba"],[35,"Faatir","سُورَةُ فَاطِرٍ",45,"Meccan","The Originator"],[36,"Yaseen","سُورَةُ يسٓ",83,"Meccan","Yaseen"],[37,"As-Saaffaat","سُورَةُ الصَّافَّاتِ",182,"Meccan","Those drawn up in Ranks"],[38,"Saad","سُورَةُ صٓ",88,"Meccan","The letter Saad"],[39,"Az-Zumar","سُورَةُ الزُّمَرِ",75,"Meccan","The Groups"],[40,"Ghafir","سُورَةُ غَافِرٍ",85,"Meccan","The Forgiver"],[41,"Fussilat","سُورَةُ فُصِّلَتۡ",54,"Meccan","Explained in detail"],[42,"Ash-Shura","سُورَةُ الشُّورَىٰ",53,"Meccan","Consultation"],[43,"Az-Zukhruf","سُورَةُ الزُّخۡرُفِ",89,"Meccan","Ornaments of gold"],[44,"Ad-Dukhaan","سُورَةُ الدُّخَانِ",59,"Meccan","The Smoke"],[45,"Al-Jaathiya","سُورَةُ الجَاثِيَةِ",37,"Meccan","Crouching"],[46,"Al-Ahqaf","سُورَةُ الأَحۡقَافِ",35,"Meccan","The Dunes"],[47,"Muhammad","سُورَةُ مُحَمَّدٍ",38,"Medinan","Muhammad"],[48,"Al-Fath","سُورَةُ الفَتۡحِ",29,"Medinan","The Victory"],[49,"Al-Hujuraat","سُورَةُ الحُجُرَاتِ",18,"Medinan","The Inner Apartments"],[50,"Qaaf","سُورَةُ قٓ",45,"Meccan","The letter Qaaf"],[51,"Adh-Dhaariyat","سُورَةُ الذَّارِيَاتِ",60,"Meccan","The Winnowing Winds"],[52,"At-Tur","سُورَةُ الطُّورِ",49,"Meccan","The Mount"],[53,"An-Najm","سُورَةُ النَّجۡمِ",62,"Meccan","The Star"],[54,"Al-Qamar","سُورَةُ القَمَرِ",55,"Meccan","The Moon"],[55,"Ar-Rahmaan","سُورَةُ الرَّحۡمَٰن",78,"Medinan","The Beneficent"],[56,"Al-Waaqia","سُورَةُ الوَاقِعَةِ",96,"Meccan","The Inevitable"],[57,"Al-Hadid","سُورَةُ الحَدِيدِ",29,"Medinan","The Iron"],[58,"Al-Mujaadila","سُورَةُ المُجَادلَةِ",22,"Medinan","The Pleading Woman"],[59,"Al-Hashr","سُورَةُ الحَشۡرِ",24,"Medinan","The Exile"],[60,"Al-Mumtahana","سُورَةُ المُمۡتَحنَةِ",13,"Medinan","She that is to be examined"],[61,"As-Saff","سُورَةُ الصَّفِّ",14,"Medinan","The Ranks"],[62,"Al-Jumu'a","سُورَةُ الجُمُعَةِ",11,"Medinan","Friday"],[63,"Al-Munaafiqoon","سُورَةُ المُنَافِقُونَ",11,"Medinan","The Hypocrites"],[64,"At-Taghaabun","سُورَةُ التَّغَابُنِ",18,"Medinan","Mutual Disillusion"],[65,"At-Talaaq","سُورَةُ الطَّلَاقِ",12,"Medinan","Divorce"],[66,"At-Tahrim","سُورَةُ التَّحۡرِيمِ",12,"Medinan","The Prohibition"],[67,"Al-Mulk","سُورَةُ المُلۡكِ",30,"Meccan","The Sovereignty"],[68,"Al-Qalam","سُورَةُ القَلَمِ",52,"Meccan","The Pen"],[69,"Al-Haaqqa","سُورَةُ الحَاقَّةِ",52,"Meccan","The Reality"],[70,"Al-Ma'aarij","سُورَةُ المَعَارِجِ",44,"Meccan","The Ascending Stairways"],[71,"Nooh","سُورَةُ نُوحٍ",28,"Meccan","Noah"],[72,"Al-Jinn","سُورَةُ الجِنِّ",28,"Meccan","The Jinn"],[73,"Al-Muzzammil","سُورَةُ المُزَّمِّلِ",20,"Meccan","The Enshrouded One"],[74,"Al-Muddaththir","سُورَةُ المُدَّثِّرِ",56,"Meccan","The Cloaked One"],[75,"Al-Qiyaama","سُورَةُ القِيَامَةِ",40,"Meccan","The Resurrection"],[76,"Al-Insaan","سُورَةُ الإِنسَانِ",31,"Medinan","Man"],[77,"Al-Mursalaat","سُورَةُ المُرۡسَلَاتِ",50,"Meccan","The Emissaries"],[78,"An-Naba","سُورَةُ النَّبَإِ",40,"Meccan","The Announcement"],[79,"An-Naazi'aat","سُورَةُ النَّازِعَاتِ",46,"Meccan","Those who drag forth"],[80,"Abasa","سُورَةُ عَبَسَ",42,"Meccan","He frowned"],[81,"At-Takwir","سُورَةُ التَّكۡوِيرِ",29,"Meccan","The Overthrowing"],[82,"Al-Infitaar","سُورَةُ الانفِطَارِ",19,"Meccan","The Cleaving"],[83,"Al-Mutaffifin","سُورَةُ المُطَفِّفِينَ",36,"Meccan","Defrauding"],[84,"Al-Inshiqaaq","سُورَةُ الانشِقَاقِ",25,"Meccan","The Splitting Open"],[85,"Al-Burooj","سُورَةُ البُرُوجِ",22,"Meccan","The Constellations"],[86,"At-Taariq","سُورَةُ الطَّارِقِ",17,"Meccan","The Morning Star"],[87,"Al-A'laa","سُورَةُ الأَعۡلَىٰ",19,"Meccan","The Most High"],[88,"Al-Ghaashiya","سُورَةُ الغَاشِيَةِ",26,"Meccan","The Overwhelming"],[89,"Al-Fajr","سُورَةُ الفَجۡرِ",30,"Meccan","The Dawn"],[90,"Al-Balad","سُورَةُ البَلَدِ",20,"Meccan","The City"],[91,"Ash-Shams","سُورَةُ الشَّمۡسِ",15,"Meccan","The Sun"],[92,"Al-Lail","سُورَةُ اللَّيۡلِ",21,"Meccan","The Night"],[93,"Ad-Dhuhaa","سُورَةُ الضُّحَىٰ",11,"Meccan","The Morning Hours"],[94,"Ash-Sharh","سُورَةُ الشَّرۡحِ",8,"Meccan","The Consolation"],[95,"At-Tin","سُورَةُ التِّينِ",8,"Meccan","The Fig"],[96,"Al-Alaq","سُورَةُ العَلَقِ",19,"Meccan","The Clot"],[97,"Al-Qadr","سُورَةُ القَدۡرِ",5,"Meccan","The Power, Fate"],[98,"Al-Bayyina","سُورَةُ البَيِّنَةِ",8,"Medinan","The Evidence"],[99,"Az-Zalzala","سُورَةُ الزَّلۡزَلَةِ",8,"Medinan","The Earthquake"],[100,"Al-Aadiyaat","سُورَةُ العَادِيَاتِ",11,"Meccan","The Chargers"],[101,"Al-Qaari'a","سُورَةُ القَارِعَةِ",11,"Meccan","The Calamity"],[102,"At-Takaathur","سُورَةُ التَّكَاثُرِ",8,"Meccan","Competition"],[103,"Al-Asr","سُورَةُ العَصۡرِ",3,"Meccan","The Declining Day, Epoch"],[104,"Al-Humaza","سُورَةُ الهُمَزَةِ",9,"Meccan","The Traducer"],[105,"Al-Fil","سُورَةُ الفِيلِ",5,"Meccan","The Elephant"],[106,"Quraish","سُورَةُ قُرَيۡشٍ",4,"Meccan","Quraysh"],[107,"Al-Maa'un","سُورَةُ المَاعُونِ",7,"Meccan","Almsgiving"],[108,"Al-Kawthar","سُورَةُ الكَوۡثَرِ",3,"Meccan","Abundance"],[109,"Al-Kaafiroon","سُورَةُ الكَافِرُونَ",6,"Meccan","The Disbelievers"],[110,"An-Nasr","سُورَةُ النَّصۡرِ",3,"Medinan","Divine Support"],[111,"Al-Masad","سُورَةُ المَسَدِ",5,"Meccan","The Palm Fibre"],[112,"Al-Ikhlaas","سُورَةُ الإِخۡلَاصِ",4,"Meccan","Sincerity"],[113,"Al-Falaq","سُورَةُ الفَلَقِ",5,"Meccan","The Dawn"],[114,"An-Naas","سُورَةُ النَّاسِ",6,"Meccan","Mankind"]];
const surahGrid = document.getElementById("surah-ol");
if (surahGrid) {
  const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  surahGrid.innerHTML = SURAHS_META.map(([n,name,ar,count,type,meaning]) =>
    `<button type="button" class="surah-btn" data-surah="${n}" role="listitem">
       <span class="surah-num">${n}</span>
       <span class="surah-names"><strong>${esc(name)}</strong><small>${esc(meaning)} · ${count} ayahs · ${esc(type)}</small></span>
       <span class="surah-ar" dir="rtl" lang="ar">${esc(ar)}</span>
     </button>`).join("");
  const browser = document.getElementById("surah-browser");
  const reader = document.getElementById("surah-reader");
  const status = document.getElementById("reader-status");
  let current = 0, tarjuma = "k", cache = {};
  function showList(push) {
    reader.hidden = true; browser.hidden = false; current = 0;
    if (push && location.hash) history.pushState(null, "", location.pathname);
    browser.scrollIntoView({behavior:"smooth", block:"start"});
  }
  function renderAyahs(d) {
    document.getElementById("reader-title").textContent = d.n + ". " + d.enName;
    document.getElementById("reader-arname").textContent = d.arName;
    document.getElementById("reader-meta").textContent =
      d.meaning + " · " + d.type + " · " + d.ayahs.length + " ayahs · Source: Taj Quran — Arabic matn + Kanzul Iman (Imam Ahmad Raza Khan)";
    document.getElementById("reader-ayahs").innerHTML = d.ayahs.map((a,i) =>
      `<div class="ayah"><p class="ayah-ar" dir="rtl" lang="ar">${esc(a.ar)} <span class="ayah-num">﴿${i+1}﴾</span></p>` +
      (tarjuma !== "m" && a.k ? `<p class="ayah-ur" dir="rtl" lang="ur"><span class="tarjuma-label">Kanzul Iman:</span> ${esc(a.k)}</p>` : "") +
      (tarjuma !== "k" && a.m ? `<p class="ayah-ur" dir="rtl" lang="ur"><span class="tarjuma-label">Maududi:</span> ${esc(a.m)}</p>` : "") +
      `</div>`).join("");
    status.textContent = "";
    ["reader-prev","reader-prev2"].forEach(id => document.getElementById(id).disabled = d.n <= 1);
    ["reader-next","reader-next2"].forEach(id => document.getElementById(id).disabled = d.n >= 114);
  }
  async function openSurah(n, push) {
    if (n < 1 || n > 114) return;
    current = n;
    browser.hidden = true; reader.hidden = false;
    if (push) history.pushState(null, "", "#surah-" + n);
    reader.scrollIntoView({behavior:"smooth", block:"start"});
    if (cache[n]) { renderAyahs(cache[n]); return; }
    status.textContent = "Surah load ho rahi hai…";
    document.getElementById("reader-ayahs").innerHTML = "";
    try {
      const r = await fetch("quran/surah-" + String(n).padStart(3,"0") + ".json");
      if (!r.ok) throw new Error(r.status);
      const d = await r.json(); cache[n] = d;
      if (current === n) renderAyahs(d);
    } catch (e) {
      status.textContent = "Surah load nahi hui, internet check karke dobara click karein.";
    }
  }
  surahGrid.addEventListener("click", e => {
    const b = e.target.closest("[data-surah]");
    if (b) openSurah(+b.dataset.surah, true);
  });
  ["reader-back","reader-back2"].forEach(id =>
    document.getElementById(id).addEventListener("click", () => showList(true)));
  ["reader-prev","reader-prev2"].forEach(id =>
    document.getElementById(id).addEventListener("click", () => openSurah(current - 1, true)));
  ["reader-next","reader-next2"].forEach(id =>
    document.getElementById(id).addEventListener("click", () => openSurah(current + 1, true)));
  document.querySelectorAll("[data-tarjuma]").forEach(b => b.addEventListener("click", () => {
    tarjuma = b.dataset.tarjuma;
    document.querySelectorAll("[data-tarjuma]").forEach(x => x.classList.toggle("active", x === b));
    if (cache[current]) renderAyahs(cache[current]);
  }));
  const surahSearch = document.getElementById("surah-search");
  if (surahSearch) surahSearch.addEventListener("input", () => {
    const q = surahSearch.value.trim().toLowerCase().replace(/[^a-z0-9]/g,"");
    let shown = 0;
    surahGrid.querySelectorAll(".surah-btn").forEach((btn, i) => {
      const [n,name,,,,meaning] = SURAHS_META[i];
      const hay = (name + meaning).toLowerCase().replace(/[^a-z0-9]/g,"");
      const hit = !q || hay.includes(q) || String(n) === surahSearch.value.trim();
      btn.style.display = hit ? "" : "none"; if (hit) shown++;
    });
    const c = document.getElementById("surah-count");
    if (c) c.textContent = shown + " surah" + (shown === 1 ? "" : "s") + (q ? " mili" : "");
  });
  function fromHash() {
    const m = location.hash.match(/^#surah-(\d{1,3})$/);
    if (m) openSurah(+m[1], false); else if (current) showList(false);
  }
  window.addEventListener("hashchange", fromHash);
  window.addEventListener("popstate", fromHash);
  fromHash();
}

// Darood Pak book (page turn)
const DAROODS = [["Darood-e-Ibrahimi","نماز کے تشہد میں پڑھا جانے والا درود","اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ إِنَّكَ حَمِيْدٌ مَّجِيْدٌ ۞ اَللّٰهُمَّ بَارِكْ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ كَمَا بَارَكْتَ عَلٰى إِبْرَاهِيْمَ وَعَلٰى آلِ إِبْرَاهِيْمَ إِنَّكَ حَمِيْدٌ مَّجِيْدٌ","Allahumma salli ala Muhammadin wa ala aali Muhammad, kama sallaita ala Ibraheema wa ala aali Ibraheem, innaka Hameedum Majeed. Allahumma barik ala Muhammadin wa ala aali Muhammad, kama barakta ala Ibraheema wa ala aali Ibraheem, innaka Hameedum Majeed.","اے اللہ! محمد ﷺ اور آلِ محمد ﷺ پر رحمت نازل فرما جیسے تو نے ابراہیم علیہ السلام اور آلِ ابراہیم پر رحمت نازل فرمائی، بے شک تو تعریف کیا گیا، بزرگی والا ہے۔ اے اللہ! محمد ﷺ اور آلِ محمد ﷺ پر برکت نازل فرما جیسے تو نے ابراہیم علیہ السلام اور آلِ ابراہیم پر برکت نازل فرمائی، بے شک تو تعریف کیا گیا، بزرگی والا ہے۔"],["Darood-e-Taj","مشہور درودِ تاج شریف","اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ صَاحِبِ التَّاجِ وَالْمِعْرَاجِ وَالْبُرَاقِ وَالْعَلَمِ، دَافِعِ الْبَلَاءِ وَالْوَبَاءِ وَالْقَحْطِ وَالْمَرَضِ وَالْأَلَمِ، اِسْمُهٗ مَكْتُوْبٌ مَرْفُوْعٌ مَشْفُوْعٌ مَنْقُوْشٌ فِي اللَّوْحِ وَالْقَلَمِ، سَيِّدِ الْعَرَبِ وَالْعَجَمِ، جِسْمُهٗ مُقَدَّسٌ مُعَطَّرٌ مُطَهَّرٌ مُنَوَّرٌ فِي الْبَيْتِ وَالْحَرَمِ، شَمْسِ الضُّحٰى، بَدْرِ الدُّجٰى، صَدْرِ الْعُلٰى، نُوْرِ الْهُدٰى، كَهْفِ الْوَرٰى، مِصْبَاحِ الظُّلَمِ، جَمِيْلِ الشِّيَمِ، شَفِيْعِ الْأُمَمِ، صَاحِبِ الْجُوْدِ وَالْكَرَمِ، وَاللّٰهُ عَاصِمُهٗ، وَجِبْرِيْلُ خَادِمُهٗ، وَالْبُرَاقُ مَرْكَبُهٗ، وَالْمِعْرَاجُ سَفَرُهٗ، وَسِدْرَةُ الْمُنْتَهٰى مَقَامُهٗ، وَقَابَ قَوْسَيْنِ مَطْلُوْبُهٗ، وَالْمَطْلُوْبُ مَقْصُوْدُهٗ، وَالْمَقْصُوْدُ مَوْجُوْدُهٗ، سَيِّدِ الْمُرْسَلِيْنَ، خَاتَمِ النَّبِيِّيْنَ، شَفِيْعِ الْمُذْنِبِيْنَ، أَنِيْسِ الْغَرِيْبِيْنَ، رَحْمَةٍ لِّلْعٰلَمِيْنَ، رَاحَةِ الْعَاشِقِيْنَ، مُرَادِ الْمُشْتَاقِيْنَ، شَمْسِ الْعَارِفِيْنَ، سِرَاجِ السَّالِكِيْنَ، مِصْبَاحِ الْمُقَرَّبِيْنَ، مُحِبِّ الْفُقَرَاءِ وَالْغُرَبَاءِ وَالْمَسَاكِيْنِ، سَيِّدِ الثَّقَلَيْنِ، نَبِيِّ الْحَرَمَيْنِ، إِمَامِ الْقِبْلَتَيْنِ، وَسِيْلَتِنَا فِي الدَّارَيْنِ، صَاحِبِ قَابَ قَوْسَيْنِ، مَحْبُوْبِ رَبِّ الْمَشْرِقَيْنِ وَالْمَغْرِبَيْنِ، جَدِّ الْحَسَنِ وَالْحُسَيْنِ، مَوْلَانَا وَمَوْلَى الثَّقَلَيْنِ، أَبِي الْقَاسِمِ مُحَمَّدِ بْنِ عَبْدِ اللّٰهِ، نُوْرٍ مِّنْ نُّوْرِ اللّٰهِ، يَا أَيُّهَا الْمُشْتَاقُوْنَ بِنُوْرِ جَمَالِهٖ، صَلُّوْا عَلَيْهِ وَاٰلِهٖ وَأَصْحَابِهٖ وَسَلِّمُوْا تَسْلِيْمًا","Allahumma salli ala Sayyidina wa Maulana Muhammadin, Sahibit-Taji wal-Mi'raji wal-Buraqi wal-Alam, Dafi'il-bala'i wal-waba'i wal-qahti wal-maradi wal-alam. Ismuhu maktubum marfu'um mashfu'um manqushun fil-lawhi wal-qalam. Sayyidil-Arabi wal-Ajam. Jismuhu muqaddasum mu'attarum mutahharum munawwarun fil-bayti wal-haram. Shamsid-duha, Badril-duja, Sadril-ula, Nuril-huda, Kahfil-wara, Misbahiz-zulam, Jamilish-shiyam, Shafi'il-umam, Sahibil-judi wal-karam. Wallahu aasimuh, wa Jibrilu khadimuh, wal-Buraqu markabuh, wal-Mi'raju safaruh, wa Sidratul-Muntaha maqamuh, wa Qaba Qawsayni matlubuh, wal-matlubu maqsuduh, wal-maqsudu mawjuduh. Sayyidil-mursaleen, Khatamin-nabiyyeen, Shafi'il-muznibeen, Aneesil-ghareebeen, Rahmatil-lil-aalameen, Rahatil-aashiqeen, Muradil-mushtaqeen, Shamsil-aarifeen, Sirajis-salikeen, Misbahil-muqarrabin, Muhibbil-fuqara'i wal-ghuraba'i wal-masakeen. Sayyidis-saqalayn, Nabiyyil-haramayn, Imamul-qiblatayn, Waseelatuna fid-darayn, Sahibu Qaba Qawsayn, Mahbubu Rabbil-mashriqayni wal-maghribayn, Jaddil-Hasani wal-Husayn, Maulana wa Maulas-saqalayn, Abil-Qasimi Muhammadibni Abdillah, Noorim-min-Noorillah. Ya ayyuhal-mushtaquna bi-Noori jamalih, sallu alayhi wa aalihi wa ashabihi wa sallimu tasleema.","اے اللہ! ہمارے آقا و مولا محمد ﷺ پر رحمت نازل فرما، جو تاج، معراج، براق اور عَلَم والے ہیں؛ بلا، وبا، قحط، بیماری اور تکلیف کو دور فرمانے والے ہیں؛ جن کا نام لوح و قلم میں لکھا ہوا، بلند کیا ہوا، شفاعت سے سرفراز اور منقوش ہے؛ جو عرب و عجم کے سردار ہیں؛ جن کا جسمِ اقدس مقدس، معطر، پاکیزہ اور بیت اللہ و حرم میں نورانی ہے؛ جو چاشت کے سورج، اندھیری رات کے چودھویں چاند، بلندیوں کے صدر، ہدایت کے نور، مخلوق کی پناہ، اندھیروں کے چراغ، خوبصورت عادتوں والے، امتوں کے شفیع اور جود و کرم کے مالک ہیں۔ اللہ ان کا محافظ ہے، جبریل علیہ السلام ان کے خادم ہیں، براق ان کی سواری ہے، معراج ان کا سفر ہے، سدرۃ المنتہیٰ ان کا مقام ہے، قاب قوسین ان کا مطلوب ہے، مطلوب ان کا مقصود ہے اور مقصود ان کے پاس موجود ہے۔ وہ رسولوں کے سردار، نبیوں کے خاتم، گناہگاروں کے شفیع، غریبوں کے مونس، جہانوں کے لیے رحمت، عاشقوں کی راحت، مشتاقوں کی مراد، عارفوں کے سورج، سالکوں کے چراغ، مقربوں کے چراغ اور فقیروں، غریبوں اور مسکینوں سے محبت فرمانے والے ہیں۔ وہ جن و انس کے سردار، حرمین کے نبی، دونوں قبلوں کے امام، دونوں جہانوں میں ہمارا وسیلہ، قاب قوسین والے، مشرقین و مغربین کے رب کے محبوب، حسن و حسین رضی اللہ عنہما کے نانا، ہمارے مولا اور جن و انس کے مولا، ابو القاسم محمد بن عبد اللہ ﷺ، اللہ کے نور سے نور ہیں۔ اے ان کے جمال کے نور کے مشتاقو! ان پر، ان کی آل اور اصحاب پر درود اور خوب سلام بھیجو۔"],["Darood-e-Tunajjina","مشکلات سے نجات کی دعا والا مشہور درود","اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا مُحَمَّدٍ وَّعَلٰى اٰلِ سَيِّدِنَا مُحَمَّدٍ صَلَاةً تُنْجِيْنَا بِهَا مِنْ جَمِيْعِ الْأَهْوَالِ وَالْاٰفَاتِ، وَتَقْضِيْ لَنَا بِهَا جَمِيْعَ الْحَاجَاتِ، وَتُطَهِّرُنَا بِهَا مِنْ جَمِيْعِ السَّيِّئَاتِ، وَتَرْفَعُنَا بِهَا عِنْدَكَ أَعْلَى الدَّرَجَاتِ، وَتُبَلِّغُنَا بِهَا أَقْصَى الْغَايَاتِ مِنْ جَمِيْعِ الْخَيْرَاتِ فِي الْحَيَاةِ وَبَعْدَ الْمَمَاتِ، إِنَّكَ عَلٰى كُلِّ شَيْءٍ قَدِيْرٌ","Allahumma salli ala Sayyidina Muhammadin wa ala aali Sayyidina Muhammad, salatan tunjina biha min jami'il-ahwali wal-afat, wa taqdi lana biha jami'al-hajat, wa tutahhiruna biha min jami'is-sayyi'at, wa tarfa'una biha indaka a'lad-darajat, wa tuballighuna biha aqsal-ghayati min jami'il-khayrati fil-hayati wa ba'dal-mamat, innaka ala kulli shay'in qadir.","اے اللہ! ہمارے آقا محمد ﷺ پر اور ہمارے آقا محمد ﷺ کی آل پر ایسی رحمت نازل فرما جس کے ذریعے تو ہمیں تمام ہولناکیوں اور آفتوں سے نجات دے، جس کے ذریعے تو ہماری تمام حاجتیں پوری فرمائے، جس کے ذریعے تو ہمیں تمام گناہوں سے پاک کرے، جس کے ذریعے تو ہمیں اپنے ہاں بلند ترین درجات تک پہنچائے، اور جس کے ذریعے تو ہمیں زندگی میں اور موت کے بعد تمام بھلائیوں کی انتہائی منزلوں تک پہنچا دے۔ بے شک تو ہر چیز پر قادر ہے۔"],["Darood-e-Nariya / Kamila","صلاۃِ تفریجیہ کے نام سے بھی مشہور","اَللّٰهُمَّ صَلِّ صَلَاةً كَامِلَةً وَّسَلِّمْ سَلَامًا تَامًّا عَلٰى سَيِّدِنَا مُحَمَّدِ الَّذِيْ تَنْحَلُّ بِهِ الْعُقَدُ، وَتَنْفَرِجُ بِهِ الْكُرَبُ، وَتُقْضٰى بِهِ الْحَوَائِجُ، وَتُنَالُ بِهِ الرَّغَائِبُ وَحُسْنُ الْخَوَاتِيْمِ، وَيُسْتَسْقَى الْغَمَامُ بِوَجْهِهِ الْكَرِيْمِ، وَعَلٰى اٰلِهٖ وَصَحْبِهٖ فِيْ كُلِّ لَمْحَةٍ وَّنَفَسٍ بِعَدَدِ كُلِّ مَعْلُوْمٍ لَّكَ","Allahumma salli salatan kamilatan wa sallim salaman tamman ala Sayyidina Muhammadinil-lazi tanhallu bihil-uqad, wa tanfariju bihil-kurab, wa tuqda bihil-hawa'ij, wa tunalu bihir-ragha'ibu wa husnul-khawatim, wa yustasqal-ghamamu bi-wajhihil-kareem, wa ala aalihi wa sahbihi fi kulli lamhatin wa nafasin bi-adadi kulli ma'lumin lak.","اے اللہ! ہمارے آقا محمد ﷺ پر کامل رحمت اور مکمل سلامتی نازل فرما، جن کے وسیلے سے گرہیں کھلتی ہیں، پریشانیاں دور ہوتی ہیں، حاجتیں پوری ہوتی ہیں، آرزوئیں اور اچھا خاتمہ حاصل ہوتا ہے، اور جن کے روئے انور کے وسیلے سے بادلوں سے بارش طلب کی جاتی ہے؛ اور ان کی آل اور اصحاب پر بھی، ہر لمحے اور ہر سانس میں، تیرے علم میں موجود ہر چیز کی تعداد کے برابر۔"],["Shab-e-Jummah Ka Darood","جمعہ کی رات پڑھا جانے والا مشہور درود","اَللّٰهُمَّ صَلِّ وَسَلِّمْ وَبَارِكْ عَلٰى سَيِّدِنَا مُحَمَّدِنِ النَّبِيِّ الْأُمِّيِّ الْحَبِيْبِ الْعَالِي الْقَدْرِ الْعَظِيْمِ الْجَاهِ وَعَلٰى اٰلِهٖ وَصَحْبِهٖ وَسَلِّمْ","Allahumma salli wa sallim wa barik ala Sayyidina Muhammadinin-Nabiyyil-Ummiyyil-Habibil-Aaliyil-Qadril-Azimil-Jah, wa ala aalihi wa sahbihi wa sallim.","اے اللہ! ہمارے آقا محمد ﷺ پر رحمت، سلامتی اور برکت نازل فرما، جو امی نبی، محبوب، بلند مرتبہ اور عظیم شان والے ہیں، اور ان کی آل اور اصحاب پر بھی سلام نازل فرما۔"],["Darood-e-Mahi","مشہور درودِ ماہی","اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ بِعَدَدِ كُلِّ ذَرَّةٍ مِّائَةَ أَلْفِ أَلْفِ مَرَّةٍ وَّبَارِكْ وَسَلِّمْ","Allahumma salli ala Muhammadin wa ala aali Muhammad, bi-adadi kulli zarratin mi'ata alfi alfi marrah, wa barik wa sallim.","اے اللہ! محمد ﷺ اور آلِ محمد ﷺ پر ہر ذرے کی تعداد کے برابر، لاکھوں لاکھ مرتبہ رحمت نازل فرما، اور برکت و سلامتی نازل فرما۔"],["Darood-e-Shifa","مشہور درودِ شفا","اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ بِعَدَدِ كُلِّ دَآءٍ وَّدَوَآءٍ وَّبَارِكْ وَسَلِّمْ","Allahumma salli ala Muhammadin wa ala aali Muhammad, bi-adadi kulli da'in wa dawa', wa barik wa sallim.","اے اللہ! محمد ﷺ اور آلِ محمد ﷺ پر ہر بیماری اور ہر دوا کی تعداد کے برابر رحمت نازل فرما، اور برکت و سلامتی نازل فرما۔"],["Salat-o-Salam","محافل میں پڑھا جانے والا مشہور صلاۃ و سلام","اَلصَّلٰوةُ وَالسَّلَامُ عَلَيْكَ يَا رَسُوْلَ اللّٰه ۞ اَلصَّلٰوةُ وَالسَّلَامُ عَلَيْكَ يَا حَبِيْبَ اللّٰه ۞ اَلصَّلٰوةُ وَالسَّلَامُ عَلَيْكَ يَا نَبِيَّ اللّٰه ۞ اَلصَّلٰوةُ وَالسَّلَامُ عَلَيْكَ يَا نُوْرَ اللّٰه","Assalatu wassalamu alaika ya RasoolAllah. Assalatu wassalamu alaika ya HabeebAllah. Assalatu wassalamu alaika ya NabiyyAllah. Assalatu wassalamu alaika ya NoorAllah.","اے اللہ کے رسول ﷺ! آپ پر درود و سلام ہو۔ اے اللہ کے محبوب ﷺ! آپ پر درود و سلام ہو۔ اے اللہ کے نبی ﷺ! آپ پر درود و سلام ہو۔ اے اللہ کے نور ﷺ! آپ پر درود و سلام ہو۔"],["Sallallahu Ala Muhammad","مختصر مشہور درود","صَلَّى اللّٰهُ عَلٰى مُحَمَّدٍ صَلَّى اللّٰهُ عَلَيْهِ وَسَلَّمَ","Sallallahu ala Muhammad, sallallahu alaihi wa sallam.","اللہ محمد ﷺ پر رحمت نازل فرمائے، اللہ ان پر رحمت اور سلامتی نازل فرمائے۔"],["Jazallahu Anna Muhammadan","مشہور مختصر درود","جَزَى اللّٰهُ عَنَّا مُحَمَّدًا مَّا هُوَ أَهْلُهٗ","Jazallahu anna Muhammadan ma huwa ahluh.","اللہ ہماری طرف سے محمد ﷺ کو وہ جزا عطا فرمائے جس کے وہ اہل ہیں۔"],["Allahumma Salli Ala Sayyidina Wa Maulana","مشہور مختصر درود","اَللّٰهُمَّ صَلِّ عَلٰى سَيِّدِنَا وَمَوْلَانَا مُحَمَّدٍ وَّعَلٰى اٰلِهٖ وَسَلِّمْ","Allahumma salli ala Sayyidina wa Maulana Muhammadin wa ala aalihi wa sallim.","اے اللہ! ہمارے آقا و مولا محمد ﷺ پر اور ان کی آل پر رحمت اور سلامتی نازل فرما۔"],["Darood-e-Awwal-o-Akhir","اول و آخر پڑھا جانے والا مشہور درود","اَللّٰهُمَّ صَلِّ عَلٰى مُحَمَّدٍ وَّعَلٰى آلِ مُحَمَّدٍ كَمَا تُحِبُّ وَتَرْضٰى","Allahumma salli ala Muhammadin wa ala aali Muhammad, kama tuhibbu wa tarda.","اے اللہ! محمد ﷺ اور آلِ محمد ﷺ پر ایسی رحمت نازل فرما جیسی تو پسند فرماتا اور راضی ہوتا ہے۔"]];
const bookPage = document.getElementById("book-page");
if (bookPage) {
  let bi = 0;
  const idx = document.getElementById("book-index");
  idx.innerHTML = DAROODS.map((d,i) => `<option value="${i}">${i+1}. ${d[0]}</option>`).join("");
  function showBook(i, dir) {
    bi = (i + DAROODS.length) % DAROODS.length;
    const d = DAROODS[bi];
    bookPage.classList.remove("turn-next","turn-prev");
    void bookPage.offsetWidth;
    bookPage.classList.add(dir < 0 ? "turn-prev" : "turn-next");
    document.getElementById("book-title").textContent = d[0];
    document.getElementById("book-sub").textContent = d[1];
    document.getElementById("book-arabic").textContent = d[2];
    document.getElementById("book-roman").textContent = d[3];
    document.getElementById("book-urdu").textContent = d[4];
    document.getElementById("book-pageno").textContent = "Safha " + (bi+1) + " / " + DAROODS.length;
    idx.value = bi;
  }
  document.getElementById("book-next").addEventListener("click", () => showBook(bi+1, 1));
  document.getElementById("book-prev").addEventListener("click", () => showBook(bi-1, -1));
  idx.addEventListener("change", () => showBook(+idx.value, 1));
  let tx = null;
  bookPage.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, {passive:true});
  bookPage.addEventListener("touchend", e => {
    if (tx === null) return;
    const dx = e.changedTouches[0].clientX - tx; tx = null;
    if (dx < -50) showBook(bi+1, 1); else if (dx > 50) showBook(bi-1, -1);
  }, {passive:true});
  showBook(0, 1);
}
