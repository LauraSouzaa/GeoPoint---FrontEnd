# GeoPoints - CRUD de Pontos Geográficos

Trabalho G2 da disciplina de Desenvolvimento Frontend.

## Integrantes:
- João Pedro Lantelme | Matrícula: 1139790
- Laura Portella de Souza |1139306

## Tecnologia escolhida

HTML, CSS e JavaScript puro (sem frameworks).

## API utilizada

GeoPoint API: https://geopoint-7p97.onrender.com

Endpoints usados (recurso `/api/points`): `POST`, `GET` (lista), `GET /{id}`, `PUT /{id}` e `DELETE /{id}`.

A URL base fica em um único lugar: a constante `API_BASE_URL` no arquivo `js/api.js`.

## Como rodar o projeto

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no VS Code.
3. Abra o arquivo `index.html` com a extensão Live Server (ou direto no navegador).
4. Confirme que a API está no ar (se estiver no Render, a primeira requisição pode demorar alguns segundos).

## Telas

| Tela | Arquivo | Operações |
|------|---------|-----------|
| Listagem | `index.html` | GET lista, filtro, excluir |
| Cadastro | `formulario.html` | POST |
| Detalhe | `ponto.html?id=...` | GET por id, excluir |
| Edição | `formulario.html?id=...` | GET por id + PUT |

## Estrutura

- `css/style.css`: estilos de todas as páginas
- `js/api.js`: funções que chamam a API
- `js/ui.js`: funções reutilizáveis (mensagens e linha da tabela)
- `js/lista.js`, `js/formulario.js`, `js/detalhe.js`: um JavaScript por tela

## Prints das telas

### Listagem
![Tela de listagem](images/TelaInicial.png)

### Filtro
![Tela de filtro](images/TelaFiltro1.png)

### Filtro sem resultado
![Tela de filtro sem resultado](images/TelaFiltro2.png)

### Cadastro
![Tela de cadastro](images/TelaCadastro.png)

### Detalhe
![Tela de detalhe](images/TelaDetalhePonto.png)

### Edição
![Tela de edição](images/TelaEditarPonto.png)

### Confirmação de exclusão
![Confirmação ao excluir](images/TelaExcluirPonto.png)