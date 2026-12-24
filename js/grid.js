/* Grade: três destaques com fatos e três compactos com miniatura. */
const grid = $("#projectGrid");

const repoIcon = p => `<a class="btn square" href="${p.repo}" target="_blank" rel="noopener" aria-label="Repositório no GitHub de ${p.title}" title="Repositório no GitHub">${ICON.github}</a>`;

function cardHtml(p, i) {
  const major = i < 3;
  const cover = `<div class="card-cover${p.coverBg || !major ? " contain" : ""}"${p.coverBg || !major ? ` style="background:${p.coverBg || "#1d2024"}"` : ""}><img src="assets/${p.cover}" alt="${p.alt}" /></div>`;
  const text = `
    <div class="card-body">
      <div class="card-tags"><span class="tag">${p.area}</span>${p.badge ? `<span class="badge">${p.badge}</span>` : ""}</div>
      <h2><a href="?projeto=${p.id}" data-project="${p.id}">${p.title}</a></h2>
      <p class="card-desc">${p.desc}</p>
      ${major ? `<ul class="facts">${p.facts.map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join("")}</ul>` : ""}
    </div>
    <div class="card-foot">
      <span class="card-tools">${p.tools.slice(0, 3).join(" · ")}</span>
      <span class="card-actions">${repoIcon(p)}<span class="btn card-cta" aria-hidden="true">Ver projeto</span></span>
    </div>`;
  return major ? `<li class="card major">${cover}${text}</li>` : `<li class="card minor">${cover}<div class="card-side">${text}</div></li>`;
}

function renderGrid() {
  grid.innerHTML = PROJECTS.map(cardHtml).join("");
  grid.querySelectorAll("a[data-project]").forEach(a => a.addEventListener("click", e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    e.preventDefault();
    history.replaceState({ layer: "home" }, "");
    history.pushState({ layer: "project", fromHome: true }, "", "?projeto=" + a.dataset.project);
    route();
  }));
}
