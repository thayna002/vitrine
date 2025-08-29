# Vitrine — Projeto Final de Angular - Módulo I 

SPA simples construída com Angular (standalone) e Bootstrap. Funcionalidades:
- Vitrine (lista de produtos) com busca reativa
- Botões “Detalhes” e “Adicionar ao carrinho” nos cards
- Carrinho (/carrinho) com +/−, remover e total
- Checkout (/checkout) com Reactive Forms e mensagem de sucesso ao concluir

## Tecnologias
Angular CLI 20.x, RxJS, HttpClient, Bootstrap 5. API de exemplo: DummyJSON.

## Como rodar
npm install
ng serve -o
(abre em http://localhost:4200)

## Build
ng build

## Rotas principais
/                 Home (lista + busca)
/produto/:id      Detalhe (título com uppercase)
/carrinho         Itens do carrinho
/checkout         Formulário de finalização

## Organização
core/ (navbar, footer), pages/ (home, product-detail, cart, checkout),
shared/ (card-product), services/ (product, cart), models/ (IProduct).
