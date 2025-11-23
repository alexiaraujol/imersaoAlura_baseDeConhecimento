let dados = [];
let container = document.querySelector(".card-container")
let inputBusca = document.querySelector("input[type='text']");

// Função para buscar os dados e renderizar os cards iniciais
async function carregarDados() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);
}

// Função para filtrar os dados e renderizar novamente
function filtrarDados() {
    const termoBusca = inputBusca.value.toLowerCase();
    const dadosFiltrados = dados.filter(livro => {
        return livro.nome.toLowerCase().includes(termoBusca) ||
               livro.autor.toLowerCase().includes(termoBusca) ||
               livro.genero.toLowerCase().includes(termoBusca);
    });

    renderizarCards(dadosFiltrados);
}

function renderizarCards(dados) {
    // Limpa o container antes de renderizar novos cards
    container.innerHTML = "";

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <article class="card">
                <img src=${dado.capa} alt="">
                <div>

                    <div class="sobre-livro">
                        <h2>${dado.nome}</h2>
                        <div class="informacoes">
                            <p class="text1">Autor:</p>
                            <p>${dado.autor}</p>
                        </div>
                        <div class="informacoes">
                            <p class="text1">Gênero:</p>
                            <p>${dado.genero}
                            </p>
                        </div>
                        <div class="informacoes">
                            <p class="text1">Sinopse:</p>
                            <p>${dado.sinopse}</p>
                        </div>
                        <a href=${dado.site}
                            target="_blank" class="text1">Saiba mais</a>
                    </div>

                </div>
        `

        container.appendChild(article);    
    }
}

// Adiciona o evento de 'input' para filtrar em tempo real
inputBusca.addEventListener("input", filtrarDados);

// Mantém a funcionalidade do botão de busca
function iniciarBusca() {
    filtrarDados();
}

// Carrega os dados quando a página é carregada
carregarDados();