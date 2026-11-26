// Mostra uma mensagem (tipo: info, success ou error)
function mostrarMensagem(elemento, texto, tipo) {
    elemento.textContent = texto;
    elemento.className = 'message ' + tipo;
}

function ocultarMensagem(elemento) {
    elemento.textContent = '';
    elemento.className = 'message hidden';
}

function criarCelula(texto) {
    const celula = document.createElement('td');
    celula.textContent = texto;
    return celula;
}

function criarLinkAcao(texto, endereco) {
    const link = document.createElement('a');
    link.className = 'action-link';
    link.href = endereco;
    link.textContent = texto;
    return link;
}

function criarBotaoExcluir(aoClicar) {
    const botao = document.createElement('button');
    botao.type = 'button';
    botao.className = 'action-button delete';
    botao.textContent = 'Excluir';
    botao.addEventListener('click', aoClicar);
    return botao;
}

// Monta uma linha da tabela para um ponto
function criarLinhaPonto(ponto, aoExcluir) {
    const linha = document.createElement('tr');

    // Nome (link para o detalhe)
    const celulaNome = document.createElement('td');
    const linkNome = document.createElement('a');
    linkNome.className = 'point-name';
    linkNome.href = 'ponto.html?id=' + ponto.id;
    linkNome.textContent = ponto.name;
    celulaNome.appendChild(linkNome);

    // Descrição (se não tiver, mostra um traço)
    let descricao = ponto.description;
    if (!descricao) {
        descricao = '—';
    }

    // Ações
    const celulaAcoes = document.createElement('td');
    const grupo = document.createElement('div');
    grupo.className = 'actions';
    grupo.appendChild(criarLinkAcao('Ver', 'ponto.html?id=' + ponto.id));
    grupo.appendChild(criarLinkAcao('Editar', 'formulario.html?id=' + ponto.id));
    grupo.appendChild(criarBotaoExcluir(aoExcluir));
    celulaAcoes.appendChild(grupo);

    linha.appendChild(celulaNome);
    linha.appendChild(criarCelula(descricao));
    linha.appendChild(criarCelula(ponto.latitude));
    linha.appendChild(criarCelula(ponto.longitude));
    linha.appendChild(celulaAcoes);

    return linha;
}
