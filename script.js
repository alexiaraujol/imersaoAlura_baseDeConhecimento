let cardContainer = document.querySelector(".card-container");
let dados = [];
let campoBusca = document.querySelector("header input");
let botaoBusca = document.getElementById("botao-busca");

botaoBusca.addEventListener("click", buscarLivros);

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCards(dados);

    campoBusca.addEventListener("keyup", (event) => {
        if (event.key === "Enter") {
            buscarLivros();
        }
    });

    const termoBusca = campoBusca.value.toLowerCase();
    const resultados = dados.filter(livro =>
        livro.nome.toLowerCase().includes(termoBusca) ||
        livro.autor.toLowerCase().includes(termoBusca)
    );
    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; 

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
                                   target="_blank"          class="text1">Saiba mais</a>
                           </div>
        
                       </div>`
        cardContainer.appendChild(article);

    }

}

