const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const v = (x, label) => x || `<span class="ph">[PENDING: ${label}]</span>`;
const ALL = ARTICLES.flatMap(a => a.items.map(p => ({...p, art: a})));
const RIGHTS = CHARTER.flatMap(a => a.items.map(p => ({...p, art: a})));
const title = p => v(p.title, "Title for " + p.id);
const row = (num, head, body) => `<div class="row"><div class="num">${num}</div><div><h3>${head}</h3>${body}</div></div>`;
const page = (name, body, trail = "") => `<p class="crumbs"><a href="#home">Home</a> / ${trail}${name}</p><h1>${name}</h1>${body}`;
const toc = '<a href="#contents">Table of Contents</a> / ';
const copy = c => `<button data-copy="${c}">Copy citation and link</button>`;
const INDEX = [["charter","Charter of Rights"],["legislation","Legislation"],["judiciary","Judiciary"],["limitations","Limitations of Power"]];
const list = () => INDEX.map(([k, n], i) => row("ABCD"[i] || "", `<a href="#${k}">${n}</a>`, "")).join("");
const provisionRow = (p, pre = "p") => row(p.id, `<a href="#${pre}-${p.id}">${title(p)}</a>`, `<p class="meta">${p.status || "Status pending"}</p>`);

const rightRow = p => `<details class="item"><summary>${row(p.id, title(p), p.title ? "" : `<p class="meta">${p.status || "Status pending"}</p>`)}</summary><div class="body"><p>${v(p.text, "Text for " + p.id)}</p>${p.details ? `<p>${p.details}</p>` : ""}${copy("CoRE Charter §" + p.id).replace("data-copy", `data-hash="r-${p.id}" data-copy`)} <a href="#r-${p.id}">Open full page</a></div></details>`;
const book = (name, arts, items, pre) => page(name, `<p><button data-all>Expand or collapse all</button></p>` +
  arts.map(a => `<details><summary>Article ${a.num}: ${a.title}</summary><div>${a.intro ? `<p class="meta">${a.preamble ? "<b>Preamble:</b><br>" : ""}${a.intro}</p>` : ""}${items.filter(p => p.art === a).map(p => pre === "r" ? rightRow(p) : provisionRow(p, pre)).join("")}</div></details>`).join(""), toc);

function right(id) {
  const i = RIGHTS.findIndex(p => p.id === id), p = RIGHTS[i];
  if (!p) return page("Not found", "<p>No right has that number.</p>");
  const field = (k, x) => `<dt>${k}</dt><dd>${x}</dd>`;
  const related = RIGHTS.filter(o => o.art === p.art && o.id !== id).map(o => `<a href="#r-${o.id}">§${o.id}</a>`).join(", ");
  const step = (o, t) => o ? `<a href="#r-${o.id}">${t} §${o.id}</a>` : "<span></span>";
  return page(`§${id} ${title(p)}`, `<p class="meta">Article ${p.art.num}: ${p.art.title}</p>${copy("CoRE Charter §" + id)}<dl>
    ${field("Provision", v(p.text, "Text for " + id))}${p.details || !p.title ? field("Details and explanation", v(p.details, "Details for " + id)) : ""}${p.status || !p.title ? field("Status", p.status || "Status pending") : ""}${p.effective || !p.title ? field("Effective date", v(p.effective, "Effective date")) : ""}
    ${field("Related provisions", related)}</dl><div class="pager">${step(RIGHTS[i - 1], "Previous:")}${step(RIGHTS[i + 1], "Next:")}</div>`, toc + '<a href="#charter">Charter of Rights</a> / ');
}

// numbered straight through so every entry has its own link
const MEMBERS = COMMITTEE.flatMap(g => g.items);
const committee = () => `<p class="crumbs"><a href="#home">Home</a> / Ethics Committee Organization</p><img class="seal" src="assets/logo-ec.png" alt="Ethics Committee seal"><h1>Ethics Committee Organization</h1>` +
  COMMITTEE.map(g => `<h2>${g.title}</h2>` + g.items.map(m => `<div id="committee-${MEMBERS.indexOf(m) + 1}">${row(g.items.indexOf(m) + 1, m.name, m.text.map(t => `<p>${t}</p>`).join(""))}</div>`).join("")).join("");

const VIEWS = {
  committee,
  charter: () => book("Charter of Rights", CHARTER, RIGHTS, "r"),
  home: () => `<img class="seal" src="assets/logo-ec.png" alt="Ethics Committee seal"><h1>Code of Regulations &amp; Ethics</h1><p>${SITE.intro}</p>
    <h2>Contents</h2>${list()}`,
  contents: () => page("Table of Contents", list()),
  legislation: () => book("Legislation", ARTICLES, ALL, "p"),
  resources: () => page("Resources", SITE.resources.map(r => `<h2>${r.title}</h2><p>${r.url ? `<a href="${r.url}" target="_blank" rel="noopener">${r.text}</a>` : r.text}</p>`).join(""))
};

function provision(id) {
  const i = ALL.findIndex(p => p.id === id), p = ALL[i];
  if (!p) return page("Not found", "<p>No provision has that number.</p>");
  const field = (k, x) => `<dt>${k}</dt><dd>${v(x, k)}</dd>`;
  const related = (p.related || ALL.filter(o => o.art === p.art && o.id !== id).map(o => o.id)).map(r => `<a href="#p-${r}">§${r}</a>`).join(", ");
  const step = (o, t) => o ? `<a href="#p-${o.id}">${t} §${o.id}</a>` : "<span></span>";
  return page(`§${id} ${title(p)}`, `<p class="meta">Article ${p.art.num}: ${p.art.title}</p>${copy("CoRE §" + id)}<dl>
    ${field("Description", p.description)}${field("Classification", p.classification)}${field("Penalty", p.penalty)}${field("Notes and exceptions", p.notes)}${field("Status", p.status)}${field("Effective date", p.effective)}
    <dt>Related provisions</dt><dd>${related}</dd></dl><div class="pager">${step(ALL[i - 1], "Previous:")}${step(ALL[i + 1], "Next:")}</div>`, toc + '<a href="#legislation">Legislation</a> / ');
}

function rows(key) {
  const s = SECTIONS[key];
  return s.items.map(([h, t], i) => `<div id="${key}-${i + 1}">${row(`${s.code}.${i + 1}`, h, `<p>${v(t, h)}</p>${copy(`CoRE §${s.code}.${i + 1}`).replace("data-copy", `data-hash="${key}-${i + 1}" data-copy`)}`)}</div>`).join("");
}
function section(key) {
  const s = SECTIONS[key];
  return page(s.title, (s.seal ? `<img class="seal" src="${s.seal}" alt="Ethics Committee seal">` : "") + (rows(key) || v("", s.title)), toc);
}

function search(q) {
  const items = [
    ...RIGHTS.map(p => ["r-" + p.id, `Charter §${p.id} ${p.title || ""}`, [p.art.title, p.art.intro, p.text, p.details].join(" ")]),
    ...ALL.map(p => ["p-" + p.id, `§${p.id} ${p.title || ""}`, [p.art.title, p.description, p.classification, p.penalty, p.notes].join(" ")]),
    ...Object.entries(SECTIONS).flatMap(([k, s]) => s.items.map(([h, t], i) => [`${k}-${i + 1}`, `§${s.code}.${i + 1} ${h}`, `${s.title} ${t}`])),
    ...MEMBERS.map((m, i) => ["committee-" + (i + 1), m.name, "Ethics Committee " + m.text.join(" ")]),
    ...SITE.resources.map(r => ["resources", r.title, r.text])
  ];
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hits = items.filter(x => words.every(w => (x[1] + " " + x[2]).toLowerCase().includes(w)));
  return page("Search results", `<p>${hits.length} result(s) for “${esc(q)}”</p>` + hits.map(h => `<p><a href="#${h[0]}">${h[1]}</a></p>`).join(""));
}

function render() {
  let h = "home";
  try { h = decodeURIComponent(location.hash.slice(1)) || "home"; } catch {}
  const [, key, n] = h.match(/^([a-z]+)(?:-(\d+))?$/) || [];
  $("#view").innerHTML = h.startsWith("p-") ? provision(h.slice(2))
    : h.startsWith("r-") ? right(h.slice(2))
    : h.startsWith("search/") ? search(h.slice(7))
    : key === "introduction" ? VIEWS.home()
    : key === "committee" ? committee()
    : SECTIONS[key] ? section(key)
    : (VIEWS[h] || (() => page("Not found", "<p>That page does not exist.</p>")))();
  $("#nav").classList.remove("open"); $("#menu").setAttribute("aria-expanded", false);
  const target = n && document.getElementById(h);
  target ? target.scrollIntoView() : scrollTo(0, 0);
}

$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
$("#find").onsubmit = e => { e.preventDefault(); const q = $("#q").value.trim(); if (q) location.hash = "search/" + encodeURIComponent(q); };
$("#view").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  if ("all" in b.dataset) { const d = [...document.querySelectorAll("details")], open = d.some(x => !x.open); d.forEach(x => x.open = open); }
  if (b.dataset.copy) {
    const link = location.href.split("#")[0] + (b.dataset.hash ? "#" + b.dataset.hash : location.hash);
    navigator.clipboard.writeText(`${b.dataset.copy} ${link}`).then(() => b.textContent = "Copied", () => b.textContent = "Copy failed");
  }
};
addEventListener("hashchange", render);
render();
