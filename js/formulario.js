const parametros = new URLSearchParams(window.location.search);
const idEdicao = parametros.get('id');

const formulario = document.getElementById('form-ponto');
const mensagemForm = document.getElementById('mensagem');
const botaoSalvar = document.getElementById('botao-salvar');

// Se tem id na URL, é edição: carrega os dados do ponto
async function iniciarFormulario() {
    if (!idEdicao) {
        return;
    }

    document.getElementById('titulo-formulario').textContent = 'Editar ponto';
    botaoSalvar.textContent = 'Salvar alterações';
    mostrarMensagem(mensagemForm, 'Carregando dados do ponto...', 'info');

    try {
        const ponto = await buscarPonto(idEdicao);
        document.getElementById('name').value = ponto.name;
        document.getElementById('description').value = ponto.description || '';
        document.getElementById('latitude').value = ponto.latitude;
        document.getElementById('longitude').value = ponto.longitude;
        ocultarMensagem(mensagemForm);
    } catch (erro) {
        mostrarMensagem(mensagemForm, 'Não foi possível carregar o ponto. ' + erro.message, 'error');
        botaoSalvar.disabled = true;
    }
}

// Devolve a mensagem de erro, ou '' se estiver tudo certo
function validarPonto(nome, descricao, latitudeTexto, longitudeTexto) {
    if (nome === '') {
        return 'O nome é obrigatório.';
    }
    if (nome.length > 100) {
        return 'O nome deve ter no máximo 100 caracteres.';
    }
    if (descricao.length > 255) {
        return 'A descrição deve ter no máximo 255 caracteres.';
    }

    const latitude = Number(latitudeTexto);
    if (latitudeTexto === '' || isNaN(latitude) || latitude < -90 || latitude > 90) {
        return 'A latitude deve ser um número entre -90 e 90.';
    }

    const longitude = Number(longitudeTexto);
    if (longitudeTexto === '' || isNaN(longitude) || longitude < -180 || longitude > 180) {
        return 'A longitude deve ser um número entre -180 e 180.';
    }

    return '';
}

async function salvarPonto(evento) {
    evento.preventDefault();
    ocultarMensagem(mensagemForm);

    const nome = document.getElementById('name').value.trim();
    const descricao = document.getElementById('description').value.trim();
    const latitudeTexto = document.getElementById('latitude').value;
    const longitudeTexto = document.getElementById('longitude').value;

    const erroValidacao = validarPonto(nome, descricao, latitudeTexto, longitudeTexto);
    if (erroValidacao !== '') {
        mostrarMensagem(mensagemForm, erroValidacao, 'error');
        return;
    }

    // latitude e longitude vão como número
    const ponto = {
        name: nome,
        description: descricao,
        latitude: Number(latitudeTexto),
        longitude: Number(longitudeTexto)
    };

    // Desabilita o botão para não salvar duas vezes
    botaoSalvar.disabled = true;
    botaoSalvar.textContent = 'Salvando...';

    try {
        if (idEdicao) {
            await atualizarPonto(idEdicao, ponto);
        } else {
            await criarPonto(ponto);
        }
        window.location.href = 'index.html';
    } catch (erro) {
        mostrarMensagem(mensagemForm, 'Não foi possível salvar. ' + erro.message, 'error');
        botaoSalvar.disabled = false;
        if (idEdicao) {
            botaoSalvar.textContent = 'Salvar alterações';
        } else {
            botaoSalvar.textContent = 'Salvar ponto';
        }
    }
}

formulario.addEventListener('submit', salvarPonto);

iniciarFormulario();
