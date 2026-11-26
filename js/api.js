// URL base da API (fica só aqui)
const API_BASE_URL = 'https://geopoint-7p97.onrender.com';
const URL_PONTOS = API_BASE_URL + '/api/points';

// Devolve uma mensagem de acordo com o código de erro
function mensagemPorStatus(status) {
    if (status === 400) {
        return 'Dados inválidos. Confira os campos e verifique se este ponto já não está cadastrado.';
    }
    if (status === 404) {
        return 'Ponto não encontrado. Ele pode ter sido excluído.';
    }
    if (status >= 500) {
        return 'Erro no servidor. Tente novamente em alguns instantes.';
    }
    return 'Erro HTTP ' + status;
}

// Faz a requisição e trata os erros
async function fazerRequisicao(url, opcoes) {
    let resposta;

    try {
        resposta = await fetch(url, opcoes);
    } catch (erro) {
        throw new Error('Não foi possível conectar ao servidor. Verifique se a API está ligada e se o CORS está configurado.');
    }

    if (!resposta.ok) {
        throw new Error(mensagemPorStatus(resposta.status));
    }

    // O DELETE responde 204, sem corpo
    if (resposta.status === 204) {
        return null;
    }

    return await resposta.json();
}

async function listarPontos() {
    return await fazerRequisicao(URL_PONTOS);
}

async function buscarPonto(id) {
    return await fazerRequisicao(URL_PONTOS + '/' + id);
}

async function criarPonto(ponto) {
    return await fazerRequisicao(URL_PONTOS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ponto)
    });
}

async function atualizarPonto(id, ponto) {
    return await fazerRequisicao(URL_PONTOS + '/' + id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ponto)
    });
}

async function excluirPonto(id) {
    return await fazerRequisicao(URL_PONTOS + '/' + id, {
        method: 'DELETE'
    });
}
