// Catálogo de produtos da Neabi Coffee
const produtos = [
  {
    nome: "Expresso",
    descricao: "Um café intenso e encorpado, preparado na medida certa.",
    preco: "R$ 8,00",
    imagem: "image/expresso.jpg",
    alt: "Expresso tradicional",
    destaque: "Mais pedido"
  },
  {
    nome: "Cappuccino",
    descricao: "Expresso, leite vaporizado e uma camada cremosa de espuma.",
    preco: "R$ 14,00",
    imagem: "image/cappuccino.jpg",
    alt: "Cappuccino cremoso",
    destaque: "Favorito"
  },
  {
    nome: "Latte",
    descricao: "Leite aveludado combinado com expresso de sabor suave.",
    preco: "R$ 15,00",
    imagem: "image/latte.jpg",
    alt: "Latte macchiato",
    destaque: "Suave"
  },
  {
    nome: "Mocha",
    descricao: "Expresso, chocolate e leite cremoso em uma combinação doce.",
    preco: "R$ 16,00",
    imagem: "image/mocha.jpg",
    alt: "Mocha com chocolate",
    destaque: "Especial"
  },
  {
    nome: "Americano",
    descricao: "Expresso diluído em água quente para um sabor mais leve.",
    preco: "R$ 10,00",
    imagem: "image/americano.jpg",
    alt: "Café americano",
    destaque: "Leve"
  },
  {
    nome: "Café Gelado",
    descricao: "Expresso refrescante servido com gelo e leite.",
    preco: "R$ 13,00",
    imagem: "image/cafe-gelado.jpg",
    alt: "Café gelado",
    destaque: "Gelado"
  },
  {
    nome: "Macchiato",
    descricao: "Expresso marcado por uma pequena porção de espuma de leite.",
    preco: "R$ 12,00",
    imagem: "image/macchiato.jpg",
    alt: "Macchiato de café",
    destaque: "Aromático"
  },
  {
    nome: "Chocolate Quente",
    descricao: "Chocolate cremoso servido bem quente e finalizado com espuma.",
    preco: "R$ 14,00",
    imagem: "image/chocolate-quente.jpg",
    alt: "Chocolate quente",
    destaque: "Cremoso"
  },
  {
    nome: "Café com Leite",
    descricao: "A combinação clássica de café coado com leite aquecido.",
    preco: "R$ 11,00",
    imagem: "image/cafe-com-leite.jpg",
    alt: "Café com leite tradicional",
    destaque: "Tradicional"
  },
  {
    nome: "Affogato",
    descricao: "Sorvete de creme finalizado com expresso quente.",
    preco: "R$ 18,00",
    imagem: "image/affogato.jpg",
    alt: "Affogato com sorvete",
    destaque: "Sobremesa"
  }
];

const listaProdutos = document.querySelector(".produtos__lista");
const formularioBusca = document.querySelector("#formulario-busca");
const campoBusca = document.querySelector("#busca");
const mensagemBusca = document.querySelector("#mensagem-busca");
const botaoLimpar = document.querySelector("#limpar-busca");

// Monta os cards usando os dados do array.
function renderizarProdutos(lista) {
  listaProdutos.innerHTML = "";

  lista.forEach((produto) => {
    const card = document.createElement("article");
    card.classList.add("produto-card");

    card.innerHTML = `
      <img class="produto-card__imagem" src="${produto.imagem}" alt="${produto.alt}">
      <div class="produto-card__conteudo">
        <span class="badge">${produto.destaque}</span>
        <h3 class="produto-card__titulo">${produto.nome}</h3>
        <p class="produto-card__descricao">${produto.descricao}</p>
        <span class="produto-card__preco">${produto.preco}</span>
        <a class="botao" href="#nome">Avaliar produto</a>
      </div>
    `;

    listaProdutos.appendChild(card);
  });
}

// Remove acentos e diferenças entre maiúsculas e minúsculas.
function normalizarTexto(texto) {
  return texto
    .toLocaleLowerCase("pt-BR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Procura o texto informado no nome, na descrição ou no destaque.
function buscarProdutos(termo) {
  const pesquisa = normalizarTexto(termo);

  return produtos.filter((produto) => {
    const conteudo = normalizarTexto(
      `${produto.nome} ${produto.descricao} ${produto.destaque}`
    );

    return conteudo.includes(pesquisa);
  });
}

// Mostra o resultado da pesquisa ou uma mensagem quando nada é encontrado.
function pesquisarProdutos(evento) {
  evento.preventDefault();

  const termo = campoBusca.value.trim();

  if (termo === "") {
    mensagemBusca.textContent = "Digite o nome de um produto para pesquisar.";
    campoBusca.focus();
    return;
  }

  const resultado = buscarProdutos(termo);
  renderizarProdutos(resultado);

  if (resultado.length === 0) {
    mensagemBusca.textContent = "Nenhum produto encontrado. Tente outro termo.";
    return;
  }

  mensagemBusca.textContent = `${resultado.length} produto(s) encontrado(s).`;
}

// Restaura o catálogo completo.
function restaurarProdutos() {
  campoBusca.value = "";
  mensagemBusca.textContent = "Exibindo todos os produtos.";
  renderizarProdutos(produtos);
}

formularioBusca.addEventListener("submit", pesquisarProdutos);
botaoLimpar.addEventListener("click", restaurarProdutos);

// Exibe todos os produtos quando a página é aberta.
renderizarProdutos(produtos);
