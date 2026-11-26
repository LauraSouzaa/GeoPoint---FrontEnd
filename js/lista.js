let pontos = [];

const corpoTabela = document.getElementById('tabela-pontos');
const campoFiltro = document.getElementById('filtro');
const mensagem = document.getElementById('mensagem');
const contador = document.getElementById('total-pontos');

// Busca os pontos na API
async function carregarLista() {
    mostrarMensagem(mensagem, 'Carregando...', 'info');

    try {
        pontos = await listarPontos();
        ocultarMensagem(mensagem);
        mostrarPontos();
    } catch (erro) {
        pontos = [];
        corpoTabela.textContent = '';
        contador.textContent = '0 pontos';
        mostrarMensagem(mensagem, 'Não foi possível carregar os pontos. ' + erro.message, 'error');
    }
}

// Devolve só os pontos que têm o texto digitado no nome ou na descrição
function filtrarPontos(texto) {
    const resultado = [];

    for (let i = 0; i < pontos.length; i++) {
        const nome = pontos[i].name.toLowerCase();

        let descricao = '';
        if (pontos[i].description) {
            descricao = pontos[i].description.toLowerCase();
        }

        if (nome.includes(texto) || descricao.includes(texto)) {
            resultado.push(pontos[i]);
        }
    }

    return resultado;
}

// Desenha a tabela
function mostrarPontos() {
    const texto = campoFiltro.value.trim().toLowerCase();
    const filtrados = filtrarPontos(texto);

    corpoTabela.textContent = '';

    if (filtrados.length === 1) {
        contador.textContent = '1 ponto';
    } else {
        contador.textContent = filtrados.length + ' pontos';
    }

    if (filtrados.length === 0) {
        const linha = document.createElement('tr');
        const celula = document.createElement('td');
        celula.colSpan = 5;
        celula.textContent = 'Nenhum ponto encontrado';
        linha.appendChild(celula);
        corpoTabela.appendChild(linha);
        return;
    }

    for (let i = 0; i < filtrados.length; i++) {
        const ponto = filtrados[i];
        const linha = criarLinhaPonto(ponto, function () {
            excluirDaLista(ponto);
        });
        corpoTabela.appendChild(linha);
    }
}

async function excluirDaLista(ponto) {
    const confirmou = confirm('Deseja realmente excluir "' + ponto.name + '"?');
    if (!confirmou) {
        return;
    }

    try {
        await excluirPonto(ponto.id);

        // Tira o ponto da lista sem recarregar a página
        const restantes = [];
        for (let i = 0; i < pontos.length; i++) {
            if (pontos[i].id !== ponto.id) {
                restantes.push(pontos[i]);
            }
        }
        pontos = restantes;

        mostrarPontos();
        mostrarMensagem(mensagem, 'Ponto excluído com sucesso.', 'success');
    } catch (erro) {
        mostrarMensagem(mensagem, 'Não foi possível excluir o ponto. ' + erro.message, 'error');
    }
}

campoFiltro.addEventListener('input', mostrarPontos);

carregarLista();
