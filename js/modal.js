/* Janela do projeto: topo com repositório, setas junto do nome e fechar; visual à esquerda, texto ao lado.
   Em Indicadores o primeiro item da galeria é o painel interativo. */
const currentId = () => new URLSearchParams(location.search).get("projeto");

function goProject(step) {
  const i = PROJECTS.findIndex(p => p.id === currentId());
  const next = PROJECTS[(i + step + PROJECTS.length) % PROJECTS.length];
  history.replaceState({ layer: "project", fromHome: history.state && history.state.fromHome }, "", "?projeto=" + next.id);
  route();
}
function closeProject() {
  if (history.state && history.state.fromHome) { history.back(); return; }
  history.replaceState({ layer: "home" }, "", location.pathname);
  route();
}

/* Três fatos, depois contexto, impacto e processo. */
const sideHtml = (p, extra) => `<aside class="case-side">
    <ul class="facts">${p.facts.map(([a, b]) => `<li><strong>${a}</strong><span>${b}</span></li>`).join("")}</ul>
    <section><h2>Problema</h2><p>${p.problem}</p></section>
    <section><h2>Resultado</h2><p>${p.result}</p></section>
    <section><h2>O que foi feito</h2><ul>${p.done.map(d => `<li>${d}</li>`).join("")}</ul></section>
    ${extra || ""}
    <ul class="chips">${p.tools.map(t => `<li>${t}</li>`).join("")}</ul>
  </aside>`;

const formulaHtml = () => `<section class="case-formula"><h2>SLA por canal, na planilha</h2>
  <pre>=MÉDIASE(Base_Monitoramento!$C$2:$C$49; A9;
  Base_Monitoramento!$E$2:$E$49)</pre></section>`;

const outputHtml = o => `<section class="case-output"><h2>${o.title}</h2>${fileBox(o.name, o.text)}<p>${o.note}</p></section>`;

function stageHtml(slides) {
  const s = slides[0];
  if (!s.img && !s.video && !s.live) return `<div class="case-stage"><div class="media-html">${s.html}</div><p class="media-caption">${s.caption}</p></div>`;
  const many = slides.length > 1;
  return `<div class="case-stage">
    ${s.live ? `<div class="dash-slot"></div>` : ""}
    <div class="media">
      <img tabindex="0" role="button" />
      ${slides.some(x => x.video) ? `<video controls playsinline preload="metadata" hidden></video>` : ""}
    </div>
    <p class="media-caption"></p>
    ${many ? `<div class="strip"><button type="button" class="media-arrow" data-step="-1" aria-label="Imagem anterior">${ICON.prev}</button><div class="thumbs" role="group" aria-label="Visões do projeto">${slides.map((x, i) => `<button type="button" class="thumb" data-slide="${i}" ><img src="assets/${x.thumb || x.img}" alt="" /><span>${x.label}</span></button>`).join("")}</div><button type="button" class="media-arrow" data-step="1" aria-label="Próxima imagem">${ICON.next}</button></div>` : ""}
  </div>`;
}

function bindGallery(slides) {
  const img = $(".media img", projectDlg);
  if (!img) return;
  let at = 0;
  const show = i => {
    at = i;
    const s = slides[at], caption = $(".media-caption", projectDlg), slot = $(".dash-slot", projectDlg);
    if (slot) slot.hidden = !s.live;
    img.parentElement.hidden = !!s.live;
    img.hidden = !!s.video;
    const video = $(".media video", projectDlg);
    if (video) {
      video.hidden = !s.video;
      if (!s.video) video.pause();
      else { video.src = "assets/" + s.video; video.poster = "assets/" + s.thumb; video.setAttribute("aria-label", s.alt); }
    }
    if (s.img) {
      img.src = "assets/" + s.img;
      img.alt = s.alt;
      img.setAttribute("aria-label", "Ampliar imagem: " + s.alt);
    }
    if (s.size) img.parentElement.style.setProperty("--ratio", s.size[0] / s.size[1]);
    caption.textContent = s.caption;
    caption.hidden = !s.caption;
    if (s.live) drawResults(); // só com o painel visível e a imagem fora dá para medir
    projectDlg.querySelectorAll(".thumb").forEach((t, n) => t.setAttribute("aria-pressed", n === at));
  };
  const step = d => show((at + d + slides.length) % slides.length);
  /* Na imagem ampliada as setas passam só pelas imagens; vídeo e painel ficam na janela do projeto. */
  const fixas = slides.map((s, i) => s.img ? i : -1).filter(i => i >= 0);
  const passarZoom = d => { show(fixas[(fixas.indexOf(at) + d + fixas.length) % fixas.length]); showZoom(img); };
  const zoom = () => {
    zoomDlg.querySelectorAll("[data-zoom-step]").forEach(b => { b.hidden = fixas.length < 2; b.onclick = () => passarZoom(+b.dataset.zoomStep); });
    zoomDlg.onkeydown = e => { if (fixas.length > 1 && (e.key === "ArrowLeft" || e.key === "ArrowRight")) { e.preventDefault(); passarZoom(e.key === "ArrowLeft" ? -1 : 1); } };
    openZoom(img);
  };
  img.addEventListener("click", zoom);
  img.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); zoom(); } });
  projectDlg.querySelectorAll("[data-slide]").forEach(b => b.onclick = () => show(+b.dataset.slide));
  projectDlg.querySelectorAll("[data-step]").forEach(b => b.onclick = () => step(+b.dataset.step));
  show(0);
}

function renderProject(p) {
  const slides = STAGES[p.stage]();
  const n = PROJECTS.indexOf(p) + 1;
  const dash = p.stage === "dashboard";
  const size = slides[0].size;
  const kind = dash ? " is-dash" : "";
  const style = size ? ` style="--ratio:${size[0] / size[1]}"` : "";
  const extra = dash ? formulaHtml() : p.output ? outputHtml(p.output) : "";
  projectDlg.innerHTML = `
    <article class="case${kind}"${style}>
      <header class="case-head">
        <div class="head-actions">
          <a class="btn" href="${p.repo}" target="_blank" rel="noopener" aria-label="Repositório" title="Repositório">${ICON.github}<span>Repositório</span></a>
          <button type="button" class="btn" data-copy-link aria-label="Copiar link" title="Copiar link">${ICON.link}<span>Copiar link</span></button>
        </div>
        <div class="case-nav">
          <button type="button" class="nav-arrow prev" aria-label="Projeto anterior">${ICON.prev}</button>
          <div class="case-title">
            <h1 id="caseTitle" tabindex="-1">${p.title}</h1>
            <p><span class="tag">${p.area}</span> <span class="counter">${n} de ${PROJECTS.length}</span></p>
          </div>
          <button type="button" class="nav-arrow next" aria-label="Próximo projeto">${ICON.next}</button>
        </div>
        <button type="button" class="btn square close" data-close-project aria-label="Fechar">${ICON.close}</button>
      </header>
      <div class="case-body"><div class="frame">${stageHtml(slides)}${sideHtml(p, extra)}</div></div>
    </article>`;
  $(".nav-arrow.prev", projectDlg).onclick = () => goProject(-1);
  $(".nav-arrow.next", projectDlg).onclick = () => goProject(1);
  $("[data-close-project]", projectDlg).onclick = closeProject;
  $("[data-copy-link]", projectDlg).onclick = () => copyText(location.origin + location.pathname + "?projeto=" + p.id, "Link do projeto");
  if (!projectDlg.open) projectDlg.showModal();
  projectDlg.scrollTop = 0;
  if (dash) renderDashboard($(".dash-slot", projectDlg));
  bindGallery(slides);
}

projectDlg.addEventListener("cancel", e => { e.preventDefault(); closeProject(); });
projectDlg.addEventListener("click", e => { if (e.target === projectDlg) closeProject(); });
projectDlg.addEventListener("keydown", e => {
  if (e.altKey || e.ctrlKey || e.metaKey || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
  if (e.target.closest("input, select, video")) return;
  e.preventDefault();
  goProject(e.key === "ArrowLeft" ? -1 : 1);
});
