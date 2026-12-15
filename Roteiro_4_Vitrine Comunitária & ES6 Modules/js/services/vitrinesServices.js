// js/services/vitrinesServices.js

const STORAGE_KEY = 'garopaba_vitrine_servicos';

// Recuperar os serviços cadastrados
export function obterServicos() {
    const dados = localStorage.getItem(STORAGE_KEY);
    return dados ? JSON.parse(dados) : [];
}

// Cadastrar um novo serviço
export function salvarServico(novoServico) {
    const servicos = obterServicos();

    const servicoCompleto = {
        id: Date.now().toString(),
        dataCadastro: new Date().toISOString(),
        ...novoServico
    };

    servicos.push(servicoCompleto);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(servicos)
    );

    return servicoCompleto;
}

// Remover um serviço cadastrado
export function removerServico(id) {
    const servicos = obterServicos();

    const filtrados = servicos.filter(s => s.id !== id);

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(filtrados)
    );

    return filtrados;
}

// Atualizar um serviço existente
export function atualizarServico(id, dadosAtualizados) {

    const servicos = obterServicos();

    const index = servicos.findIndex(s => s.id === id);

    if (index !== -1) {

        servicos[index] = {
            ...servicos[index],
            ...dadosAtualizados,
            dataEdicao: new Date().toISOString()
        };

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(servicos)
        );

        return servicos[index];
    }

    return null;
}