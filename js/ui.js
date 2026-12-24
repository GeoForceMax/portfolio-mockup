/* Utilidades de tela: avisos, cópia, zoom, currículo e tema. */
const $ = (sel, root = document) => root.querySelector(sel);
const cvModal = $("#cvModal"), zoomDlg = $("#zoomDlg"), projectDlg = $("#projectDlg"), tip = $("#tip"), toast = $("#toast");
const esc = s => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

let toastTimer;
function showToast(msg) {
  // Dentro de um <dialog> aberto o aviso precisa ir junto, senão fica atrás dele.
  const host = [zoomDlg, cvModal, projectDlg].find(d => d.open) || document.body;
  host.appendChild(toast);
  toast.textContent = msg; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
}
function copyText(text, label) {
  if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => showToast(`${label} copiado: ${text}`), () => showToast(`${label}: ${text}`));
  else showToast(`${label}: ${text}`);
}

/* Zoom e currículo entram no histórico: o botão Voltar fecha a janela. */
function openDialog(dlg, hash) {
  if (dlg.open) return;
  dlg.showModal();
  history.pushState({ ...history.state, dialog: true }, "", hash || location.href);
}
function closeDialog() {
  if (history.state && history.state.dialog) history.back();
  else { cvModal.close(); zoomDlg.close(); if (location.hash) history.replaceState(history.state, "", location.pathname + location.search); }
}
function openZoom(img) {
  $("#zoomImg").src = img.src; $("#zoomImg").alt = img.alt; $("#zoomTitle").textContent = img.alt;
  zoomDlg.classList.toggle("long", img.naturalHeight > img.naturalWidth);
  openDialog(zoomDlg);
  zoomDlg.scrollTop = 0;
}
[cvModal, zoomDlg].forEach(d => {
  d.addEventListener("cancel", e => { e.preventDefault(); closeDialog(); });
  d.addEventListener("click", e => { if (e.target === d || e.target.closest("[data-close]")) closeDialog(); });
});

function updateThemeBtn() {
  const dark = document.documentElement.dataset.theme === "dark";
  $("#themeToggle").innerHTML = (dark ? ICON.sun : ICON.moon) + `<span>${dark ? "Claro" : "Escuro"}</span>`;
}
function toggleTheme() {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("portfolio_theme", next); } catch (e) {}
  updateThemeBtn();
}

function updateAccentBtn() {
  const other = document.documentElement.dataset.accent === "verde" ? "azul" : "verde";
  const b = $("#accentToggle");
  b.title = "Usar a cor " + other; b.setAttribute("aria-label", b.title);
}
$("#accentToggle").onclick = () => {
  const root = document.documentElement, verde = root.dataset.accent !== "verde";
  if (verde) root.dataset.accent = "verde"; else delete root.dataset.accent;
  try { localStorage.setItem("portfolio_accent", verde ? "verde" : "azul"); } catch (e) {}
  updateAccentBtn();
};
updateAccentBtn();
