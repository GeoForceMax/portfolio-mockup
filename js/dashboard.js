/* Painel de indicadores: filtros, números, gráficos em SVG, tabela paginada e CSV. */
const CHANNELS = [...new Set(KPI_RECORDS.map(r => r.canal))];
const START = { canal: "all", periodo: "all", status: "all", query: "", key: "sem", dir: -1, page: 0, open: false };
const state = { ...START };
const nf = v => v.toFixed(1).replace(".", ",");
const sum = (rows, k) => rows.reduce((s, r) => s + r[k], 0);
const shortName = c => c.split(" · ").pop();
let dashRoot = null;

function filteredRows() {
  const q = state.query.trim().toLowerCase();
  return KPI_RECORDS.filter(r => {
    const w = +r.sem.slice(1);
    if (state.canal !== "all" && r.canal !== state.canal) return false;
    if (state.status !== "all" && r.status !== state.status) return false;
    if (state.periodo !== "all") { const [a, b] = state.periodo.split("-").map(Number); if (w < a || w > b) return false; }
    return !q || [r.sem, r.canal, r.obs, r.status].join(" ").toLowerCase().includes(q);
  }).sort((a, b) => {
    const x = a[state.key], y = b[state.key];
    return (typeof x === "number" ? x - y : String(x).localeCompare(String(y), "pt-BR")) * state.dir || a.canal.localeCompare(b.canal);
  });
}

const isPhone = () => innerWidth <= 640;
/* No celular cada filtro é uma lista; no computador, botões à vista. */
const segment = (label, key, options) => isPhone()
  ? `<label>${label}<select data-key="${key}">${options.map(([v, t]) => `<option value="${v}"${state[key] === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>`
  : `<div class="seg" role="group" aria-label="${label}"><span>${label}</span>${options.map(([v, t]) => `<button type="button" data-key="${key}" data-value="${v}" aria-pressed="${state[key] === v}">${t}</button>`).join("")}</div>`;

function renderDashboard(box) {
  dashRoot = box;
  if (isPhone()) state.query = ""; // sem campo de busca no celular, nada pode ficar filtrando escondido
  box.innerHTML = `<div class="dash">
    <div class="dash-filters">
      ${segment("Canal", "canal", [["all", "Todos"], ...CHANNELS.map(c => [c, shortName(c)])])}
      ${segment("Semanas", "periodo", [["all", "12"], ["1-4", "1–4"], ["5-8", "5–8"], ["9-12", "9–12"]])}
      ${segment("Status", "status", [["all", "Todos"], ["No prazo", "No prazo"], ["Revisão", "Revisão"], ["Alerta SLA", "Alerta"]])}
      ${isPhone() ? "" : `<input type="search" aria-label="Buscar ocorrência" placeholder="Buscar: áudio, plenária" value="${state.query.replace(/"/g, "&quot;")}" />
      <span class="seg"><button type="button" data-reset>Limpar</button></span>`}
    </div>
    <p class="dash-hint">${KPI_RECORDS.length} registros fictícios: 4 canais, 12 semanas. ${isPhone() ? "Escolha um filtro" : "Filtre ou clique num canal"} e os números, gráficos e registros mudam juntos.</p>
    <div class="dash-results"></div>
  </div>`;
  if (!isPhone()) $("[data-reset]", box).onclick = resetDashboard;
  box.querySelectorAll(".seg button[data-key]").forEach(b => b.onclick = () => {
    state[b.dataset.key] = b.dataset.value; state.page = 0;
    box.querySelectorAll(`[data-key="${b.dataset.key}"]`).forEach(o => o.setAttribute("aria-pressed", o === b));
    drawResults();
  });
  box.querySelectorAll("select").forEach(s => s.onchange = () => { state[s.dataset.key] = s.value; state.page = 0; drawResults(); });
  const search = $("input", box);
  if (search) search.addEventListener("input", e => { state.query = e.target.value; state.page = 0; drawResults(); });
  drawResults();
}

function resetDashboard() { Object.assign(state, START); renderDashboard(dashRoot); $("[data-reset], select", dashRoot).focus(); }

function drawResults(fit) {
  const box = dashRoot && $(".dash-results", dashRoot);
  if (!box) return;
  tip.hidden = true;
  const rows = filteredRows(), n = rows.length;
  if (!n) { box.innerHTML = `<p class="empty">Nenhum registro com esses filtros. <button type="button" class="btn" id="fReset">Limpar filtros</button></p>`; $("#fReset", box).onclick = resetDashboard; return; }
  const sla = sum(rows, "sla") / n;
  const perPage = typeof fit === "number" ? fit : isPhone() ? 6 : 10;
  const pages = Math.ceil(n / perPage);
  const page = Math.min(state.page, pages - 1);
  const head = [["sem", "Semana"], ["canal", "Canal"], ["sla", "SLA", 1], ["alt", "Alterações", 1], ["falhas", "Falhas", 1], ["consMin", "Fechamento", 1], ["status", "Status"]];
  box.innerHTML = `
    <dl class="stats">
      <div class="stat${sla < 98 ? " alert" : ""}"><dt>SLA médio</dt><dd>${nf(sla)}%<small>média dos registros; ${sla < 98 ? "abaixo da meta de 98%" : "meta de 98% atingida"}</small></dd></div>
      <div class="stat"><dt>Alterações de grade</dt><dd>${sum(rows, "alt")}<small>mudanças de horário somadas</small></dd></div>
      <div class="stat"><dt>Falhas técnicas</dt><dd>${sum(rows, "falhas")}<small>de áudio, link ou sinal</small></dd></div>
      <div class="stat"><dt>Fechamento médio</dt><dd>${Math.round(sum(rows, "consMin") / n)} min<small>para consolidar o relatório</small></dd></div>
    </dl>
    <div class="charts">
      <div class="chart"><h3>SLA por semana (%), meta 98</h3><div data-chart="line"></div></div>
      <div class="chart"><h3>Falhas técnicas por semana</h3><div data-chart="bars"></div></div>
      <div class="chart"><h3>SLA por canal (%) · ${isPhone() ? "toque" : "clique"} para filtrar</h3><div data-chart="dots"></div></div>
    </div>
    ${isPhone() ? `<details class="rows"${state.open ? " open" : ""}><summary>${ICON.down}Ver os ${n} registros</summary>` : ""}
    <div class="table-wrap"><table>
      <thead><tr>${head.map(([k, l, num]) => `<th${num ? ' class="num"' : ""} aria-sort="${state.key === k ? (state.dir > 0 ? "ascending" : "descending") : "none"}"><button type="button" data-sort="${k}">${l} ${state.key === k ? (state.dir > 0 ? ICON.up : ICON.down) : ICON.sort}</button></th>`).join("")}<th>Registro</th></tr></thead>
      <tbody>${rows.slice(page * perPage, (page + 1) * perPage).map(r => `<tr>
        <td>${r.sem}</td><td>${r.canal}</td><td class="num">${nf(r.sla)}%</td><td class="num">${r.alt}</td><td class="num">${r.falhas}</td><td class="num">${r.consMin} min</td>
        <td><span class="status${r.status === "No prazo" ? "" : " bad"}">${r.status === "No prazo" ? "" : ICON.alert}${r.status}</span></td><td>${r.obs}</td></tr>`).join("")}</tbody>
    </table></div>
    <div class="pager">
      <span class="note">Página ${page + 1} de ${pages}</span>
      <button type="button" class="btn square" data-turn="-1" aria-label="Página anterior"${page ? "" : " disabled"}>${ICON.prev}</button>
      <button type="button" class="btn square" data-turn="1" aria-label="Próxima página"${page < pages - 1 ? "" : " disabled"}>${ICON.next}</button>
      <button type="button" class="btn" data-csv>Exportar CSV (${n})</button>
    </div>${isPhone() ? "</details>" : ""}`;
  const more = $(".rows", box);
  if (more) more.ontoggle = () => state.open = more.open;
  box.querySelectorAll("[data-sort]").forEach(b => b.onclick = () => {
    const k = b.dataset.sort;
    state.dir = state.key === k ? -state.dir : (k === "sem" || k === "sla" ? -1 : 1);
    state.key = k; drawResults(); $(`[data-sort="${k}"]`, box).focus();
  });
  box.querySelectorAll("[data-turn]").forEach(b => b.onclick = () => {
    state.page += +b.dataset.turn; drawResults();
    const again = $(`[data-turn="${b.dataset.turn}"]`, box);
    (again.disabled ? $("[data-csv]", box) : again).focus();
  });
  $("[data-csv]", box).onclick = () => exportCsv(rows);
  drawCharts(rows);
  // Na janela sem rolagem, a tabela ocupa a sobra e a página tem as linhas que cabem nela.
  const wrap = $(".table-wrap", box);
  if (typeof fit !== "number" && wrap.clientHeight && matchMedia("(min-width: 1021px) and (min-height: 640px)").matches) {
    const room = Math.max(3, Math.floor((wrap.clientHeight - $("thead", wrap).offsetHeight) / $("tbody tr", wrap).offsetHeight));
    if (room !== perPage) return drawResults(room);
  }
  state.page = page; // só depois de saber quantas linhas cabem
}

/* Janela redimensionada ou aparelho girado: celular e computador têm filtros diferentes. */
function redrawDashboard() {
  if (!dashRoot || !dashRoot.isConnected) return;
  if (!!$("select", dashRoot) !== isPhone()) renderDashboard(dashRoot);
  else drawResults();
}

/* Desenhados na largura real, para o texto não encolher. */
function drawCharts(rows) {
  const line = $('[data-chart="line"]', dashRoot), bars = $('[data-chart="bars"]', dashRoot), dots = $('[data-chart="dots"]', dashRoot);
  if (!line) return;
  const weeks = [...new Set(KPI_RECORDS.map(r => r.sem))].map(w => ({ w, rows: rows.filter(r => r.sem === w) })).filter(x => x.rows.length);
  const H = isPhone() ? 120 : innerHeight >= 860 ? 180 : innerHeight > 760 ? 130 : 96, L = 30, B = 18, T = 8, R = 6;
  const W = Math.max(240, line.clientWidth);
  const band = (W - L - R) / weeks.length, x = i => L + band * (i + .5);
  const vals = weeks.map(k => sum(k.rows, "sla") / k.rows.length);
  const lo = Math.floor(Math.min(...vals, 98) - .5), hi = 100;
  const y = v => T + (H - T - B) * (hi - v) / (hi - lo);
  const ticks = []; for (let t = lo; t <= hi; t += Math.ceil((hi - lo) / 3)) ticks.push(t);
  const gridY = (arr, fy) => arr.map(t => `<line class="grid-line" x1="${L}" x2="${W - R}" y1="${fy(t)}" y2="${fy(t)}"/><text x="${L - 5}" y="${fy(t) + 4}" text-anchor="end">${t}</text>`).join("");
  const every = band < 30 ? 2 : 1;
  const xLabels = weeks.map((k, i) => i % every === 0 ? `<text x="${x(i)}" y="${H - 4}" text-anchor="middle">${k.w}</text>` : "").join("");
  const hits = fmt => weeks.map((k, i) => `<rect class="hit" x="${x(i) - band / 2}" y="${T}" width="${band}" height="${H - T - B}" tabindex="0" data-tip="${fmt(k, i)}" aria-label="${fmt(k, i)}"/>`).join("");
  line.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}">${gridY(ticks, y)}
    <line class="target" x1="${L}" x2="${W - R}" y1="${y(98)}" y2="${y(98)}"/>
    <polyline fill="none" stroke="var(--data-1)" stroke-width="2" points="${vals.map((v, i) => x(i) + "," + y(v)).join(" ")}"/>
    ${vals.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="var(--data-1)" stroke="var(--surface)" stroke-width="2"/>`).join("")}
    ${xLabels}${hits((k, i) => `${k.w}: ${nf(vals[i])}%`)}</svg>`;

  const fails = weeks.map(k => sum(k.rows, "falhas"));
  const max = Math.max(1, ...fails);
  const by = v => T + (H - T - B) * (max - v) / max;
  const bticks = []; for (let t = 0; t <= max; t += Math.max(1, Math.ceil(max / 3))) bticks.push(t);
  const bw = Math.min(24, band * .55);
  bars.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}">${gridY(bticks, by)}
    ${fails.map((v, i) => v ? `<path fill="var(--data-2)" d="M${x(i) - bw / 2} ${by(0)}V${by(v) + 4}q0-4 4-4h${bw - 8}q4 0 4 4V${by(0)}z"/>` : "").join("")}
    ${xLabels}${hits((k, i) => `${k.w}: ${fails[i]} falha(s)`)}</svg>`;

  const chans = CHANNELS.map(c => ({ c, rows: rows.filter(r => r.canal === c) })).filter(z => z.rows.length);
  const W2 = Math.max(240, dots.clientWidth), RH = (H - 18) / 4, LL = 92, RR = 36;
  const cv = chans.map(z => sum(z.rows, "sla") / z.rows.length);
  const clo = Math.floor(Math.min(...cv, 98) - 1);
  const cx = v => LL + (W2 - LL - RR) * (v - clo) / (100 - clo);
  const cticks = []; for (let t = clo; t <= 100; t++) cticks.push(t);
  dots.innerHTML = `<svg viewBox="0 0 ${W2} ${H}" height="${H}">
    ${cticks.map(t => `<line class="grid-line" x1="${cx(t)}" x2="${cx(t)}" y1="0" y2="${H - 16}"/><text x="${cx(t)}" y="${H - 4}" text-anchor="middle">${t}</text>`).join("")}
    <line class="target" x1="${cx(98)}" x2="${cx(98)}" y1="0" y2="${H - 16}"/>
    ${chans.map((z, i) => { const yy = i * RH + RH / 2, v = cv[i], color = v >= 98 ? "var(--data-1)" : "var(--data-2)";
      return `<text x="0" y="${yy + 4}">${shortName(z.c)}</text>
      <circle cx="${cx(v)}" cy="${yy}" r="6" fill="${color}" stroke="var(--surface)" stroke-width="2"/>
      <text class="value" x="${W2}" y="${yy + 4}" text-anchor="end">${nf(v)}</text>
      <rect class="hit" x="0" y="${yy - RH / 2}" width="${W2}" height="${RH}" tabindex="0" data-canal="${z.c}" data-tip="${z.c}: ${nf(v)}%, ${sum(z.rows, "falhas")} falha(s)" aria-label="${z.c}: ${nf(v)}%. Filtrar este canal"/>`; }).join("")}
  </svg>`;

  dashRoot.querySelectorAll(".chart .hit").forEach(h => {
    const show = (px, py) => { projectDlg.appendChild(tip); tip.textContent = h.dataset.tip; tip.hidden = false; tip.style.left = Math.min(px + 12, innerWidth - tip.offsetWidth - 8) + "px"; tip.style.top = Math.max(8, py - 34) + "px"; };
    h.addEventListener("pointermove", e => show(e.clientX, e.clientY));
    h.addEventListener("focus", () => { const b = h.getBoundingClientRect(); show(b.left + b.width / 2, b.top + 30); });
    h.addEventListener("pointerleave", () => tip.hidden = true);
    h.addEventListener("blur", () => tip.hidden = true);
  });
  dots.querySelectorAll("[data-canal]").forEach(h => {
    const pick = () => {
      const value = state.canal === h.dataset.canal ? "all" : h.dataset.canal;
      const select = $('select[data-key="canal"]', dashRoot);
      if (select) { select.value = value; select.onchange(); return; }
      const chip = $(`[data-key="canal"][data-value="${value}"]`, dashRoot); chip.click(); chip.focus();
    };
    h.addEventListener("click", pick);
    h.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(); } });
  });
}

function exportCsv(rows) {
  const header = ["Semana", "Data", "Canal", "MinutosMonitorados", "SLAPct", "AlteracoesGrade", "FalhasTecnicas", "TempoConsolidacaoMin", "Status", "Observacao"];
  const lines = [header.join(";")].concat(rows.map(r => [r.sem, r.data, r.canal, r.minMon, nf(r.sla), r.alt, r.falhas, r.consMin, r.status, r.obs.replace(/;/g, ",")].join(";")));
  const url = URL.createObjectURL(new Blob(["\uFEFF" + lines.join("\r\n")], { type: "text/csv;charset=utf-8;" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "indicadores-operacionais-filtrado.csv" });
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  showToast(`CSV exportado com ${rows.length} registros.`);
}
