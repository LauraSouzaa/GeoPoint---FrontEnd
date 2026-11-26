const id = new URLSearchParams(window.location.search).get('id');

const mensagemDetalhe = document.getElementById('mensagem');
const areaDetalhes = document.getElementById('detalhes');

async function carregarDetalhe() {
    if (!id) {
        mostrarMensagem(mensagemDetalhe, 'Nenhum ponto foi informado.', 'error');
        return;
    }

    mostrarMensagem(mensagemDetalhe, 'Carregando...', 'info');

    try {
        const ponto = await buscarPonto(id);

        document.getElementById('detalhe-nome').textContent = ponto.name;
        document.getElementById('detalhe-descricao').textContent = ponto.description || 'Sem descrição.';
        document.getElementById('detalhe-latitude').textContent = ponto.latitude;
        document.getElementById('detalhe-longitude').textContent = ponto.longitude;
        document.getElementById('detalhe-id').textContent = ponto.id;
        document.getElementById('editar').href = 'formulario.html?id=' + id;

        ocultarMensagem(mensagemDetalhe);
        areaDetalhes.classList.remove('hidden');
    } catch (erro) {
        mostrarMensagem(mensagemDetalhe, 'Não foi possível carregar o ponto. ' + erro.message, 'error');
    }
}

async function excluirDoDetalhe() {
    const nome = document.getElementById('detalhe-nome').textContent;
    const confirmou = confirm('Deseja realmente excluir "' + nome + '"?');
    if (!confirmou) {
        return;
    }

    try {
        await excluirPonto(id);
        window.location.href = 'index.html';
    } catch (erro) {
        mostrarMensagem(mensagemDetalhe, 'Não foi possível excluir o ponto. ' + erro.message, 'error');
    }
}

document.getElementById('excluir').addEventListener('click', excluirDoDetalhe);

carregarDetalhe();
