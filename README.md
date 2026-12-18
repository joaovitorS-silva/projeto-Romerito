# Neabi Coffee

Projeto desenvolvido para a disciplina de Design Web, com o tema de uma cafeteria chamada Neabi Coffee.

## Integrantes

João Vitor da Silva Santos

Pedro Diogo Paiva de Lima

Marcos Felipe Da Silva Ferreira

## Tema e objetivo

O projeto apresenta uma cafeteria e destaca dez opções de cafés disponíveis em seu cardápio. Também possui uma seção de avaliação com campos para nome e mensagem.

A paleta escolhida utiliza tons claros de bege, marrom e branco para representar o ambiente acolhedor de uma cafeteria.

## Tipo de layout

A página inicial utiliza o formato de landing page, com navegação no topo, apresentação da cafeteria, imagem principal e estatísticas.

A página de produtos apresenta uma lista organizada de cafés e uma área para avaliação do cliente.

## Páginas do projeto

index.html: página inicial da cafeteria.

products.html: lista de produtos e seção de avaliação.

componentes.html: biblioteca de componentes desenvolvida com HTML e CSS próprios.

## Componentes simples implementados

Link de navegação: utilizado no menu para acessar a página inicial e a página de produtos.

Botão: utilizado em chamadas para ação e envio de avaliações.

Badge: utilizado para destacar informações dos produtos, como "Mais pedido", "Favorito" ou "Tradicional".

Avatar: utilizado para representar o cliente na área de avaliação.

Campo de formulário: utilizado para receber o nome e a mensagem do cliente.

## Componentes compostos implementados

Navbar: reúne os links de navegação e a indicação da página ativa.

Seção de apresentação: reúne título, descrição e imagem da cafeteria.

Card de produto: reúne imagem, badge, nome, descrição, preço e botão de avaliação.

Seção de avaliação: reúne avatar, campos de formulário e botão de envio.

## Uso de Flexbox

O Flexbox foi utilizado na navbar para centralizar os links, na seção inicial para organizar imagem e texto, nos cards de produtos para distribuir cada conteúdo e na seção de avaliação para organizar avatar, campos e botão.

## Planejamento do layout

O wireframe e a organização visual do projeto estão em docs/wireframe.md.

## Diário de bordo

O registro do desenvolvimento e do uso de inteligência artificial está em docs/diario-de-bordo.md.

## Uso de inteligência artificial

A inteligência artificial foi utilizada como apoio para tirar dúvidas, sugerir nomenclaturas BEM, organizar componentes, escolher imagens, escrever descrições e revisar partes do código. Todas as sugestões foram analisadas pelo grupo antes da aplicação.

Os registros detalhados das atividades estão no diário de bordo.

## Funcionalidades com JavaScript

A página `products.html` utiliza JavaScript para montar o catálogo dinamicamente. Os dez produtos ficam organizados em um array de objetos no arquivo `script.js`, com nome, descrição, preço, imagem, texto alternativo e destaque.

### Funcionalidades implementadas

- Renderização dos cards a partir do array de produtos.
- Pesquisa por nome, descrição ou destaque do produto.
- Pesquisa sem diferenciar letras maiúsculas, minúsculas ou acentos.
- Validação para impedir uma pesquisa vazia.
- Mensagem informativa quando nenhum produto é encontrado.
- Botão "Ver todos" para restaurar o catálogo completo.
- Mensagem demonstrativa ao enviar uma avaliação. Os dados não são enviados nem armazenados em um servidor.

### Organização do JavaScript

- `renderizarProdutos(lista)`: cria os cards e os adiciona à página.
- `normalizarTexto(texto)`: padroniza o texto para facilitar a pesquisa.
- `buscarProdutos(termo)`: filtra os produtos conforme o termo digitado.
- `pesquisarProdutos(evento)`: valida e executa a pesquisa.
- `restaurarProdutos()`: limpa a pesquisa e mostra o catálogo completo.

Os eventos de pesquisa e restauração são registrados com `addEventListener`. A atualização da lista é feita por manipulação do DOM.

### Checklist de testes manuais

- [ ] Abrir `products.html` e conferir os dez produtos.
- [ ] Pesquisar por "cappuccino" e conferir o resultado.
- [ ] Pesquisar por "CAFE" e conferir que produtos com "café" também aparecem.
- [ ] Enviar a pesquisa vazia e conferir a validação.
- [ ] Pesquisar por um termo inexistente e conferir a mensagem de nenhum resultado.
- [ ] Clicar em "Ver todos" e conferir que os dez produtos voltaram.
- [ ] Enviar a avaliação com nome e mensagem e conferir a mensagem demonstrativa.


## Como abrir o projeto

Abra o arquivo index.html em um navegador web. Também é possível utilizar a extensão Live Server no Visual Studio Code para visualizar o projeto.
