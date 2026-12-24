/* Janela do projeto: imagem à esquerda, texto ao lado e setas no topo.
   Em Indicadores o painel interativo vem primeiro e essa moldura fica abaixo dele. */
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

/* Contexto, depois impacto, depois processo. */
const sideHtml = (p, extra) => `<aside class="case-side">
    <section><h2>Problema</h2><p>${p.problem}</p></section>
    <section><h2>Resultado</h2><p>${p.result}</p></section>
    <section><h2>O que foi feito</h2><ul>${p.done.map(d => `<li>${d}</li>`).join("")}</ul></section>
    ${extra || ""}
    <ul class="chips">${p.tools.map(t => `<li>${t}</li>`).join("")}</ul>
    <div class="side-actions">
      <a class="btn" href="${p.repo}" target="_blank" rel="noopener">${ICON.github}<span>Repositório</span></a>
      <button type="button" class="btn" data-copy-link>${ICON.link}<span>Copiar link</span></button>
    </div>
  </aside>`;

/* Fica sob a imagem do Power BI, onde há espaço. */
const calcHtml = () => `<section class="calc"><h2>Como calcula</h2><dl class="defs">
    <dt>SLA médio</dt><dd>Média simples do SLA dos registros filtrados. Meta: 98,0%.</dd>
    <dt>Alterações de grade</dt><dd>Soma das mudanças de horário registradas.</dd>
    <dt>Falhas técnicas</dt><dd>Soma das falhas de áudio, link ou sinal.</dd>
    <dt>Fechamento médio</dt><dd>Média dos minutos para consolidar o relatório.</dd>
    <dt>Origem</dt><dd>48 registros fictícios (4 canais por 12 semanas).</dd>
  </dl>
  <pre>SLA médio por canal, na planilha:
=MÉDIASE(Base_Monitoramento!$C$2:$C$49; A9;
  Base_Monitoramento!$E$2:$E$49)</pre></section>`;

const outputHtml = o => `<section class="case-output"><h2>${o.title}</h2>${fileBox(o.name, o.text)}<p>${o.note}</p></section>`;

function stageHtml(slides, below = "") {
  const s = slides[0];
  if (!s.img) return `<div class="case-stage"><div class="media-html">${s.html}</div><p class="media-caption">${s.caption}</p></div>`;
  const many = slides.length > 1;
  const nav = (step, label, icon) => `<button type="button" class="img-nav ${step < 0 ? "prev" : "next"}" data-step="${step}" aria-label="${label}">${icon}</button>`;
  return `<div class="case-stage">
    <div class="media">
      <img tabindex="0" role="button" />
      ${many ? nav(-1, "Imagem anterior", ICON.prev) + nav(1, "Próxima imagem", ICON.next) : ""}
    </div>
    <p class="media-caption"></p>
    ${many ? `<div class="thumbs" role="group" aria-label="Imagens do projeto">${slides.map((x, i) => `<button type="button" class="thumb" data-slide="${i}" aria-label="${x.label}" title="${x.label}"><img src="assets/${x.img}" alt="" /></button>`).join("")}</div>` : ""}
    ${below}
  </div>`;
}

function bindGallery(slides) {
  const img = $(".media img", projectDlg);
  if (!img) return;
  let at = 0;
  const show = i => {
    at = (i + slides.length) % slides.length;
    const s = slides[at];
    img.src = "assets/" + s.img;
    img.alt = s.alt;
    img.setAttribute("aria-label", "Ampliar imagem: " + s.alt);
    $(".media-caption", projectDlg).textContent = s.caption;
    projectDlg.querySelectorAll(".thumb").forEach((t, n) => t.setAttribute("aria-pressed", n === at));
  };
  img.addEventListener("click", () => openZoom(img));
  img.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openZoom(img); } });
  projectDlg.querySelectorAll("[data-step]").forEach(b => b.onclick = () => show(at + +b.dataset.step));
  projectDlg.querySelectorAll("[data-slide]").forEach(b => b.onclick = () => show(+b.dataset.slide));
  show(0);
}

function renderProject(p) {
  const slides = STAGES[p.stage]();
  const n = PROJECTS.indexOf(p) + 1;
  const dash = p.stage === "dashboard";
  const size = slides[0].size;
  const kind = dash ? " is-dash" : size ? " has-image" : "";
  const style = size ? ` style="--ratio:${size[0] / size[1]};--thumbs:${slides.length > 1 ? "84px" : "0px"}"` : "";
  const frame = `<div class="frame">${stageHtml(slides, dash ? calcHtml() : "")}${sideHtml(p, p.output ? outputHtml(p.output) : "")}</div>`;
  const repo = `href="${p.repo}" target="_blank" rel="noopener"`;
  projectDlg.innerHTML = `
    <article class="case${kind}"${style}>
      <header class="case-head">
        <button type="button" class="nav-arrow prev" aria-label="Projeto anterior">${ICON.prev}</button>
        <div class="case-title">
          <h1 id="caseTitle" tabindex="-1">${p.title}</h1>
          <span class="tag">${p.area}</span>
          <span class="counter">${n} de ${PROJECTS.length}</span>
        </div>
        <button type="button" class="nav-arrow next" aria-label="Próximo projeto">${ICON.next}</button>
        <button type="button" class="btn square" data-close-project aria-label="Fechar">${ICON.close}</button>
      </header>
      <div class="case-body">${dash ? `<div class="dash-page"><div class="dash-slot"></div><div class="dash-actions"><button type="button" class="btn" data-more>${ICON.down}<span>Power BI e como foi feito</span></button><a class="btn square" ${repo} aria-label="Repositório" title="Repositório">${ICON.github}</a></div></div>` : ""}${frame}</div>
      <div class="case-bar">
        <a class="btn primary" ${repo}>${ICON.github}<span>Repositório</span></a>
        ${dash ? `<button type="button" class="btn" data-more>${ICON.down}<span>Relatório Power BI</span></button>` : `<button type="button" class="btn" data-copy-link>${ICON.link}<span>Copiar link</span></button>`}
      </div>
    </article>`;
  $(".nav-arrow.prev", projectDlg).onclick = () => goProject(-1);
  $(".nav-arrow.next", projectDlg).onclick = () => goProject(1);
  $("[data-close-project]", projectDlg).onclick = closeProject;
  projectDlg.querySelectorAll("[data-copy-link]").forEach(b => b.onclick = () => copyText(location.origin + location.pathname + "?projeto=" + p.id, "Link do projeto"));
  if (!projectDlg.open) projectDlg.showModal();
  projectDlg.scrollTop = 0;
  if (dash) {
    renderDashboard($(".dash-slot", projectDlg));
    projectDlg.querySelectorAll("[data-more]").forEach(b => b.onclick = () => $(".frame", projectDlg).scrollIntoView({ behavior: "smooth", block: "start" }));
  }
  bindGallery(slides);
}

projectDlg.addEventListener("cancel", e => { e.preventDefault(); closeProject(); });
projectDlg.addEventListener("click", e => { if (e.target === projectDlg) closeProject(); });
projectDlg.addEventListener("keydown", e => {
  if (e.altKey || e.ctrlKey || e.metaKey || (e.key !== "ArrowLeft" && e.key !== "ArrowRight")) return;
  if (e.target.closest("input")) return;
  e.preventDefault();
  goProject(e.key === "ArrowLeft" ? -1 : 1);
});
