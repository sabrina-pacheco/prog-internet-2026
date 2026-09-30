// js/views/vitrineView.js
import { formatarMoeda, formatarTelefone, escapeHtml } from '../utils/formatters.js';
export function renderizarCards(servicos, containerElement) {
if (!servicos || servicos.length === 0) {
containerElement.innerHTML = `
<div class="col-12 text-center py-5">
<i class="bi bi-inbox fs-1 text-muted"></i>
<h5 class="text-muted mt-2">Nenhum serviço cadastrado nesta categoria.</h5>
</div>`;
return;
}
containerElement.innerHTML = servicos.map(s => `
<div class="col-md-6 col-lg-4 mb-4">
<div class="card h-100 shadow-sm border-0 vitrine-card">
<div class="card-body">
<div class="d-flex justify-content-between align-items-center mb-2">
<span class="badge bg-success">${escapeHtml(s.categoria)}</span>
<span class="fw-bold text-primary">${formatarMoeda(s.precoBase)}</span>
</div>
<h5 class="card-title fw-bold mb-1">${escapeHtml(s.nome)}</h5>
<h6 class="text-muted small mb-3"><i class="bi bi-geo-alt-fill text-danger me-1"<p class="card-text text-secondary small">${escapeHtml(s.descricao)}</p>
</div>
<div class="card-footer bg-transparent border-0 pt-0 pb-3 d-flex justify-content-b<a href="https://wa.me/55${(s.telefone || '').replace(/\D/g, '')}" target="_blan<i class="bi bi-whatsapp me-1"></i>${formatarTelefone(s.telefone)}
</a>
<button class="btn btn-sm btn-outline-danger btn-excluir" data-id="${s.id}" titl<i class="bi bi-trash"></i>
</button>
</div>
</div>
</div>
`).join('');
}
export function exibirToast(mensagem, tipo = 'success') {
const toastEl = document.getElementById('toastNotificacao');
const toastBody = document.getElementById('toastMensagem');
if (toastEl && toastBody) {
toastBody.innerText = mensagem;
Roteiro Prático 04 — Módulo 2 (PPC CONSUP 30/2020)