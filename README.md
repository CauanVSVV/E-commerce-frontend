# E-commerce

Interface de uma loja de roupas, com catálogo por categoria, página de produto, carrinho e login.

![Página inicial da loja](docs/capa.webp)

## O que faz

- Página inicial com destaques e novas coleções.
- Catálogo separado em masculino, feminino e infantil.
- Página de produto com itens relacionados.
- Carrinho com quantidade, remoção e total.
- Cadastro e login. Com a conta aberta, o carrinho fica salvo no servidor.

## Como funciona

- Os produtos e o carrinho ficam em um contexto do React (`src/Context/ShopContext.jsx`), usado pelas páginas e pelo contador do menu.
- Depois do login, o token fica no `localStorage` e acompanha as chamadas do carrinho.

## Tecnologias

React 19, Vite, React Router, Context API e CSS.

## Rodando localmente

```bash
git clone https://github.com/CauanVSVV/E-commerce-frontend.git
cd E-commerce-frontend
yarn
yarn dev
```

O projeto abre em http://localhost:5173.

Este repositório tem só a interface. O catálogo, o login e o carrinho salvo dependem de uma API em `http://localhost:4000`, que não é pública. O endereço pode ser trocado em `src/config.js`.

| Rota da API | Uso |
| --- | --- |
| `GET /allproducts` | Lista de produtos |
| `POST /signup` e `POST /login` | Cadastro e login |
| `POST /getcart` | Carrinho da pessoa logada |
| `POST /addtocart` e `POST /removefromcart` | Alterações no carrinho |
