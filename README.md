# Achadinhos do Hevert

Vitrine de ofertas afiliadas da Shopee criada por **Hevert Pereira** ([@hevert_pereira](https://www.instagram.com/hevert_pereira) • [Legião Oficial](https://youtube.com/@legiaooficial_hevert)).

## Estrutura estática (100% HTML, CSS e JS puro)

- `index.html` — Estrutura da página, SEO e Open Graph em português.
- `styles.css` — Visual mobile-first com fonte Poppins e laranja Shopee (`#EE4D2D`).
- `app.js` — Lista de produtos (`PRODUTOS`), busca em tempo real, compartilhamento e botão flutuante no celular.
- `favicon.svg` — Ícone da vitrine.
- `.github/workflows/deploy-pages.yml` — Publicação automática no GitHub Pages ao enviar alterações para a branch `main`.

## Como adicionar ou editar um produto

Abra o arquivo `app.js`, localize o array `PRODUTOS` no topo do arquivo e adicione um novo objeto:

```js
{
  nome: "Nome do Produto",
  beneficios: [
    "Benefício curto 1",
    "Benefício curto 2",
    "Benefício curto 3",
  ],
  foto: "https://url-da-foto-real-na-shopee.jpg", // ou "" para usar ícone visual
  link: "https://s.shopee.com.br/SEU_LINK",
  icone: "vitrine", // luminaria, caixa-som, pc-gamer, air-fryer, treino ou vitrine
  destaqueVitrine: false,
}
```
