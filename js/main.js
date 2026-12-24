/* Rotas (?projeto=id, #curriculo) e ligação dos botões do topo. */
let shown = "";
function route() {
  if (!(history.state && history.state.dialog)) { cvModal.close(); zoomDlg.close(); }
  tip.hidden = true;
  const p = PROJECTS.find(x => x.id === currentId());
  const key = p ? p.id : "home";
  if (key === shown) return;
  const before = shown;
  shown = key;
  if (p) {
    renderProject(p);
    document.title = `${p.title} | Caio Correia`;
    $("#caseTitle").focus({ preventScroll: true });
  } else {
    if (projectDlg.open) projectDlg.close();
    projectDlg.innerHTML = "";
    document.title = "Caio Correia — Portfólio de Projetos";
    const a = before && grid.querySelector(`a[data-project="${before}"]`);
    if (a) a.focus({ preventScroll: true });
  }
}

document.querySelectorAll("[data-icon]").forEach(el => el.insertAdjacentHTML("afterbegin", ICON[el.dataset.icon]));
$("#copyEmailBtn").onclick = () => copyText("caionunes678@gmail.com", "E-mail");
$("#copyPhoneBtn").onclick = () => copyText("(21) 98662-0788", "WhatsApp");
$("#openCvBtn").onclick = () => openDialog(cvModal, "#curriculo");
$("#printCvBtn").onclick = () => print();
$("#themeToggle").onclick = toggleTheme;
addEventListener("popstate", route);
let resizeTimer;
addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(redrawDashboard, 150); });
updateThemeBtn();
renderGrid();
route();
if (location.hash === "#curriculo" && !cvModal.open) cvModal.showModal();
