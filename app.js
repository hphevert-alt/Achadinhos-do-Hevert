/**
 * ============================================================================
 * LISTA DE PRODUTOS — ACHADINHOS DO HEVERT
 * ============================================================================
 * COMO ADICIONAR OU EDITAR UM PRODUTO NO FUTURO:
 * 1. Copie um bloco { ... } abaixo dentro do array PRODUTOS.
 * 2. Preencha:
 *    - nome: Nome curto e chamativo do produto.
 *    - beneficios: Lista com 3 benefícios curtos (entre aspas).
 *    - foto: Cole aqui a URL real da foto do produto na Shopee (ex: "https://...").
 *            Se deixar vazio (""), o site exibe automaticamente um visual limpo
 *            com ícone grande e o nome do produto.
 *    - link: Seu link de afiliado da Shopee (ex: "https://s.shopee.com.br/...").
 *    - icone: Escolha um ícone para quando não houver foto:
 *             "luminaria", "caixa-som", "pc-gamer", "air-fryer", "treino", "vitrine"
 *    - destaqueVitrine: deixe false para produtos normais (true apenas no card final).
 * ============================================================================
 */
const PRODUTOS = [
  {
    nome: "Ventilador Luminária LED E27",
    beneficios: [
      "Ventila e ilumina com instalação fácil no bocal comum E27",
      "3 cores de luz LED e funcionamento bivolt automático",
      "Acompanha controle remoto para ajustar tudo à distância",
    ],
    // TROCAR FOTO: cole a URL da foto real do anúncio entre as aspas abaixo
    foto: "",
    link: "https://s.shopee.com.br/7AfxPASOqj",
    icone: "luminaria",
    destaqueVitrine: false,
  },
  {
    nome: "Caixa de Som Bluetooth RGB 30W",
    beneficios: [
      "Potência de 30W com iluminação LED RGB colorida",
      "Conexão Bluetooth, Rádio FM, entrada USB e função TWS",
      "Prática para levar para praia, festa ou viagem",
    ],
    // TROCAR FOTO: cole a URL da foto real do anúncio entre as aspas abaixo
    foto: "",
    link: "https://s.shopee.com.br/8AYUb5i9x0",
    icone: "caixa-som",
    destaqueVitrine: false,
  },
  {
    nome: "Computador Gamer i5 8GB SSD 240GB + Wi-Fi + GT 210",
    beneficios: [
      "Pronto para jogar e trabalhar logo ao ligar",
      "SSD de 240GB rápido para iniciar sistema e programas",
      "Processador i5, 8GB de memória, Wi-Fi e placa GT 210",
    ],
    // TROCAR FOTO: cole a URL da foto real do anúncio entre as aspas abaixo
    foto: "",
    link: "https://s.shopee.com.br/9fNINufe4j",
    icone: "pc-gamer",
    destaqueVitrine: false,
  },
  {
    nome: "Air Fryer 3,5L 1400W",
    beneficios: [
      "Fritadeira sem óleo para receitas mais leves no dia a dia",
      "Cesta espaçosa de 3,5L ideal para toda a família",
      "Fácil de limpar após o preparo dos alimentos",
    ],
    // TROCAR FOTO: cole a URL da foto real do anúncio entre as aspas abaixo
    foto: "",
    link: "https://s.shopee.com.br/907balfkdo",
    icone: "air-fryer",
    destaqueVitrine: false,
  },
  {
    nome: "Kit Whey + BCAA + Creatina + Shaker Espartanos",
    beneficios: [
      "Kit completo para potencializar sua rotina de treino",
      "Combina Whey, BCAA e Creatina em um único combo",
      "Já acompanha shaker Espartanos para preparo prático",
    ],
    // TROCAR FOTO: cole a URL da foto real do anúncio entre as aspas abaixo
    foto: "",
    link: "https://s.shopee.com.br/4B2LpxwTYO",
    icone: "treino",
    destaqueVitrine: false,
  },
  {
    nome: "Ver a vitrine completa na Shopee",
    beneficios: [
      "Mais achadinhos selecionados e atualizados toda semana",
      "Ofertas organizadas em um só lugar na coleção oficial",
      "Acesso direto ao catálogo completo recomendado pelo Hevert",
    ],
    foto: "",
    link: "https://collshp.com/detudumpouco29?view=storefront",
    icone: "vitrine",
    destaqueVitrine: true,
    textoBotao: "VER VITRINE COMPLETA",
    notaPreco: "Explore todos os achadinhos de hoje",
  },
];

// ============================================================================
// ÍCONES SVG LIMPOS (usados quando produto.foto estiver vazio ou falhar)
// ============================================================================
const ICONES_SVG = {
  luminaria: `
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 18h6" />
      <path d="M10 22h4" />
      <path d="M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2h6c0-.8.4-1.5 1-2A7 7 0 0 0 12 2Z" />
    </svg>
  `,
  "caixa-som": `
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="4" y="2" width="16" height="20" rx="3" />
      <circle cx="12" cy="14" r="4" />
      <circle cx="12" cy="6.5" r="1.5" />
    </svg>
  `,
  "pc-gamer": `
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" />
      <line x1="8" y1="21" x2="16" y2="21" />
      <line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  `,
  "air-fryer": `
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6 3h12a3 3 0 0 1 3 3v11a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V6a3 3 0 0 1 3-3Z" />
      <path d="M3 13h18" />
      <path d="M9 17h6" />
      <circle cx="12" cy="8" r="1.5" />
    </svg>
  `,
  treino: `
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6.5 6.5h11" />
      <path d="M6.5 17.5h11" />
      <path d="M3 9.5v5" />
      <path d="M6 8v8" />
      <path d="M18 8v8" />
      <path d="M21 9.5v5" />
      <path d="M8 12h8" />
    </svg>
  `,
  vitrine: `
    <svg width="38" height="38" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  `,
};

const ICONE_CHECK = `
  <svg class="benefit-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
`;

const ICONE_SETA = `
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
    <polyline points="15 3 21 3 21 9"></polyline>
    <line x1="10" y1="14" x2="21" y2="3"></line>
  </svg>
`;

// ============================================================================
// LÓGICA DA VITRINE (busca, renderização, compartilhamento e botão flutuante)
// ============================================================================
const gridEl = document.getElementById("products-grid");
const emptyStateEl = document.getElementById("empty-state");
const resultsCountEl = document.getElementById("results-count");
const searchInputEl = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search");
const resetSearchBtn = document.getElementById("reset-search-btn");
const floatingOffersBtn = document.getElementById("mobile-floating-offers");
const toastEl = document.getElementById("toast");

let toastTimer = null;

function normalizarTexto(texto) {
  return String(texto || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function escaparHtml(texto) {
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function criarFallbackVisual(produto) {
  const iconeSvg = ICONES_SVG[produto.icone] || ICONES_SVG.vitrine;
  return `
    <div class="product-visual-fallback">
      <div class="product-visual-icon">${iconeSvg}</div>
      <p class="product-visual-label">${escaparHtml(produto.nome)}</p>
    </div>
  `;
}

function criarCardProduto(produto) {
  const card = document.createElement("article");
  card.className = produto.destaqueVitrine
    ? "product-card product-card--storefront"
    : "product-card";

  const temFoto = typeof produto.foto === "string" && produto.foto.trim() !== "";
  const textoBotao = produto.textoBotao || "VER NA SHOPEE";
  const notaPreco = produto.notaPreco || "Confira o preço de hoje";

  const mediaDiv = document.createElement("div");
  mediaDiv.className = "product-media";

  if (temFoto) {
    const img = document.createElement("img");
    img.className = "product-photo";
    img.src = produto.foto.trim();
    img.alt = produto.nome;
    img.loading = "lazy";
    img.referrerPolicy = "no-referrer";
    img.addEventListener("error", () => {
      mediaDiv.innerHTML = criarFallbackVisual(produto);
    });
    mediaDiv.appendChild(img);
  } else {
    mediaDiv.innerHTML = criarFallbackVisual(produto);
  }

  const bodyDiv = document.createElement("div");
  bodyDiv.className = "product-body";

  const beneficiosHtml = (produto.beneficios || [])
    .slice(0, 3)
    .map(
      (item) => `
      <li>
        ${ICONE_CHECK}
        <span>${escaparHtml(item)}</span>
      </li>
    `
    )
    .join("");

  bodyDiv.innerHTML = `
    <h3 class="product-title">${escaparHtml(produto.nome)}</h3>
    <ul class="product-benefits">
      ${beneficiosHtml}
    </ul>
    <div class="product-footer">
      <p class="price-note">${escaparHtml(notaPreco)}</p>
      <a
        class="product-cta"
        href="${escaparHtml(produto.link)}"
        target="_blank"
        rel="noopener noreferrer sponsored"
      >
        <span>${escaparHtml(textoBotao)}</span>
        ${ICONE_SETA}
      </a>
    </div>
  `;

  card.appendChild(mediaDiv);
  card.appendChild(bodyDiv);
  return card;
}

function renderizarProdutos(termoBusca = "") {
  const termoNormalizado = normalizarTexto(termoBusca);

  const filtrados = PRODUTOS.filter((produto) => {
    if (!termoNormalizado) return true;
    const nomeNormalizado = normalizarTexto(produto.nome);
    return nomeNormalizado.includes(termoNormalizado);
  });

  gridEl.innerHTML = "";

  if (filtrados.length === 0) {
    gridEl.hidden = true;
    emptyStateEl.hidden = false;
    resultsCountEl.textContent = "0 itens encontrados";
    return;
  }

  gridEl.hidden = false;
  emptyStateEl.hidden = true;

  const fragment = document.createDocumentFragment();
  filtrados.forEach((produto) => {
    fragment.appendChild(criarCardProduto(produto));
  });
  gridEl.appendChild(fragment);

  const total = PRODUTOS.length;
  if (!termoNormalizado) {
    resultsCountEl.textContent = `${total} itens na vitrine`;
  } else {
    resultsCountEl.textContent = `Mostrando ${filtrados.length} de ${total}`;
  }
}

function limparBusca() {
  if (!searchInputEl) return;
  searchInputEl.value = "";
  clearSearchBtn.hidden = true;
  renderizarProdutos("");
  searchInputEl.focus();
}

function mostrarToast(mensagem) {
  if (!toastEl) return;
  toastEl.textContent = mensagem;
  toastEl.hidden = false;
  if (toastTimer) {
    clearTimeout(toastTimer);
  }
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 3000);
}

async function compartilharPagina() {
  const shareData = {
    title: "Achadinhos do Hevert | Ofertas na Shopee",
    text: "Confira os achadinhos selecionados pelo Hevert Pereira na Shopee!",
    url: window.location.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      return;
    } catch (err) {
      if (err && err.name === "AbortError") {
        return;
      }
    }
  }

  try {
    await navigator.clipboard.writeText(window.location.href);
    mostrarToast("Link da vitrine copiado! Agora é só colar.");
  } catch {
    const inputTemp = document.createElement("input");
    inputTemp.value = window.location.href;
    document.body.appendChild(inputTemp);
    inputTemp.select();
    document.execCommand("copy");
    document.body.removeChild(inputTemp);
    mostrarToast("Link da vitrine copiado!");
  }
}

function atualizarBotaoFlutuante() {
  if (!floatingOffersBtn) return;
  const deveExibir = window.scrollY > 220;
  floatingOffersBtn.classList.toggle("is-visible", deveExibir);
}

// Eventos iniciais
if (searchInputEl) {
  searchInputEl.addEventListener("input", (event) => {
    const valor = event.target.value;
    clearSearchBtn.hidden = valor.trim() === "";
    renderizarProdutos(valor);
  });
}

if (clearSearchBtn) {
  clearSearchBtn.addEventListener("click", limparBusca);
}

if (resetSearchBtn) {
  resetSearchBtn.addEventListener("click", limparBusca);
}

document.querySelectorAll(".js-share-btn").forEach((botao) => {
  botao.addEventListener("click", compartilharPagina);
});

window.addEventListener("scroll", atualizarBotaoFlutuante, { passive: true });

// Inicialização da vitrine
renderizarProdutos("");
atualizarBotaoFlutuante();
