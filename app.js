const WA = "923005315320";
const fmt = n => "PKR " + n.toLocaleString("en-PK");
const grid = document.getElementById("package-grid");

function renderPackages(cat) {
  document.querySelectorAll(".tabs button").forEach(b => b.classList.toggle("active", b.dataset.filter === cat));
  grid.innerHTML = PACKAGES.filter(p => p.cat === cat).map(p => `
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
renderPackages("umrah");

// Compact 7-button menu panels
document.querySelectorAll("[data-menu]").forEach(btn => {
  btn.addEventListener("click", e => {
    e.stopPropagation();
    const panel = document.getElementById("panel-" + btn.dataset.menu);
    const wasOpen = panel.classList.contains("open");
    document.querySelectorAll(".panel").forEach(p => p.classList.remove("open"));
    if (!wasOpen) panel.classList.add("open");
  });
});
document.addEventListener("click", () =>
  document.querySelectorAll(".panel").forEach(p => p.classList.remove("open")));

document.getElementById("scholarship-grid").innerHTML = SCHOLARSHIPS.map(([t, b]) => `
  <article class="card"><h3>${t}</h3><p>${b}</p>
  <a class="btn wa" target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent("Assalamualaikum, scholarship maloomat chahiye: " + t)}">WhatsApp par Poochhein</a></article>`).join("");

document.getElementById("news-grid").innerHTML = NEWS.map(n => `
  <article class="card"><span class="badge">${n.cat} · ${n.date}</span><h3>${n.title}</h3>
  <p>${n.body}</p><a href="${n.source}" target="_blank" rel="noopener">Source →</a></article>`).join("");

document.getElementById("surah-list").innerHTML = SURAHS.map(s => `<li>${s}</li>`).join("");

// Tasbeeh counter
const ZIKAR = ["SubhanAllah", "Alhamdulillah", "Allahu Akbar", "La ilaha illallah", "Astaghfirullah"];
let zi = 0, count = 0;
const wordEl = document.getElementById("zikar-word"), countEl = document.getElementById("counter");
document.getElementById("count-btn").onclick = () => { countEl.textContent = ++count; };
document.getElementById("counter-reset").onclick = () => { count = 0; countEl.textContent = 0; };
document.getElementById("zikar-next").onclick = () => {
  zi = (zi + 1) % ZIKAR.length; wordEl.textContent = ZIKAR[zi]; count = 0; countEl.textContent = 0;
};

// Enquiry -> WhatsApp (no database in this public copy; see README)
document.getElementById("enquiry-form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Assalamualaikum, enquiry:\nNaam: ${f.get("name")}\nMobile: ${f.get("phone")}\nService: ${f.get("service")}\nShehar: ${f.get("city") || "-"}\nMessage: ${f.get("message") || "-"}`;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});
