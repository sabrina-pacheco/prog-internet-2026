// js/main.js
import { obterServicos, salvarServico, removerServico } from './services/vitrineService.jsimport { renderizarCards, exibirToast } from './views/vitrineView.js';
document.addEventListener('DOMContentLoaded', () => {
const form = document.getElementById('formCadastro');
const container = document.getElementById('vitrineContainer');
const filtroCategoria = document.getElementById('filtroCategoria');
const contadorEl = document.getElementById('totalServicos');
function atualizarInterface() {
const todos = obterServicos();
const filtro = filtroCategoria.value;
const filtrados = filtro === 'todas' ? todos : todos.filter(s => s.categoria === filtrrenderizarCards(filtrados, container);
if (contadorEl) contadorEl.innerText = `${todos.length} cadastrados`;
}
// Validação e Cadastro
form.addEventListener('submit', (e) => {
e.preventDefault();
if (!form.checkValidity()) {
e.stopPropagation();
form.classList.add('was-validated');
return;
}
const novo = {
nome: document.getElementById('nome').value.trim(),
categoria: document.getElementById('categoria').value,
bairro: document.getElementById('bairro').value.trim(),
precoBase: document.getElementById('precoBase').value,
telefone: document.getElementById('telefone').value.trim(),
descricao: document.getElementById('descricao').value.trim()
};
salvarServico(novo);
form.reset();
form.classList.remove('was-validated');
atualizarInterface();
exibirToast('Empreendimento cadastrado com sucesso!');
});
Roteiro Prático 04 — Módulo 2 (PP