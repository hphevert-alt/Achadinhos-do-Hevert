Crie um site completo chamado "Achadinhos do Hevert" — vitrine de produtos afiliados da Shopee, em HTML, CSS e JavaScript puro (sem backend, 100% gratuito), pensado para celular (a maioria dos visitantes vem do Instagram), rápido e bonito, pronto para publicar no GitHub Pages em um NOVO repositório chamado achadinhos-hevert.

IDENTIDADE
- Dono: Hevert Pereira, criador do Instagram @hevert_pereira (Legião Oficial).
- Visual: cores de conversão com laranja Shopee #EE4D2D como cor principal, fonte Poppins (ExtraBold nos títulos e botões), fundo claro e limpo, cards grandes de produto.
- Rodapé em todas as telas: "Achadinhos do Hevert • Desenvolvido por Hevert Pereira" + aviso de afiliado: "Links de afiliado Shopee: você não paga nada a mais e ajuda o canal."

ESTRUTURA DA PÁGINA (uma página só, rolagem vertical)
1. Topo fixo simples: nome "Achadinhos do Hevert" + botão "Ver ofertas" que rola até os produtos.
2. Banner de abertura: chamada forte do tipo "Ofertas que eu uso e recomendo" + subtítulo curto + selo "Atualizado toda semana".
3. Grade de produtos (1 coluna no celular, 2-3 no computador). Cada card com: foto do produto, nome curto e chamativo, 3 benefícios em tópicos curtos, botão grande laranja "VER NA SHOPEE" abrindo o link de afiliado em nova aba (target="_blank" rel="noopener noreferrer sponsored").
   IMPORTANTE: NÃO invente preço fixo no código. Preço muda todo dia. Em vez de preço, o botão leva para a Shopee onde o preço atual aparece. Se quiser destacar, use textos como "Confira o preço de hoje" sem número.
4. Seção "Por que comprar pelo meu link?" explicando em 3 tópicos: mesmo preço para o comprador, compra segura dentro da Shopee, comissão ajuda o canal a continuar.
5. Botões sociais: Instagram https://www.instagram.com/hevert_pereira e YouTube https://youtube.com/@legiaooficial_hevert
6. Rodapé com crédito e aviso de afiliado acima.

PRODUTOS INICIAIS (use exatamente estes nomes e links, não invente outros)
1. Ventilador Luminária LED E27 — ventila e ilumina, rosqueia no bocal comum, 3 cores de luz, bivolt, com controle.
   Link: https://s.shopee.com.br/7AfxPASOqj
2. Caixa de Som Bluetooth RGB 30W — LED colorido, FM, USB, TWS, para praia, festa ou viagem.
   Link: https://s.shopee.com.br/8AYUb5i9x0
3. Computador Gamer i5 8GB SSD 240GB + Wi-Fi + GT 210 — pronto para jogar e trabalhar, SSD rápido.
   Link: https://s.shopee.com.br/9fNINufe4j
4. Air Fryer 3,5L 1400W — fritadeira sem óleo, cesta grande para a família, fácil de limpar.
   Link: https://s.shopee.com.br/907balfkdo
5. Kit Whey + BCAA + Creatina + Shaker Espartanos — kit completo para treino.
   Link: https://s.shopee.com.br/4B2LpxwTYO
6. Card final especial "Ver a vitrine completa na Shopee" apontando para:
   https://collshp.com/detudumpouco29?view=storefront

FOTOS DOS PRODUTOS
- Use imagens reais dos produtos. Se não conseguir buscar a foto real de cada anúncio, use um espaço visual bonito com ícone grande e o nome do produto, SEM gerar imagem falsa que pareça foto real de outro produto. Deixe no código um lugar óbvio e comentado para trocar a URL da foto de cada produto depois (array de produtos em JavaScript no topo do script, com nome, benefícios, foto e link), para facilitar adicionar produtos novos no futuro só editando esse array.

RECURSOS
- Busca simples que filtra os cards pelo nome enquanto digita.
- Botão flutuante "Ofertas" no celular.
- Compartilhar a página (Web Share API com fallback para copiar link).
- SEO básico: title, meta description e Open Graph em português.
- Caminhos relativos (./) compatíveis com GitHub Pages em subdiretório (usuario.github.io/achadinhos-hevert/).
- Acessibilidade: textos legíveis, botões grandes, contraste bom.

PUBLICAÇÃO (faça tudo)
1. Crie também o workflow .github/workflows/deploy-pages.yml para publicar automaticamente no GitHub Pages a cada push na branch main (actions/configure-pages com enablement: true, upload-pages-artifact e deploy-pages, com permissões pages: write e id-token: write).
2. Envie o projeto para um NOVO repositório no GitHub chamado achadinhos-hevert, na conta hphevert-alt, usando a integração Save to GitHub deste AI Studio.
3. Se não conseguir criar o repositório ou enviar daqui, diga isso explicitamente na resposta, sem afirmar que enviou, e entregue os arquivos completos para envio manual.

RESPOSTA FINAL (em português, direta e verificável)
Informe: o que foi criado, se o repositório achadinhos-hevert foi criado e o código enviado (com link), como ativar o GitHub Pages se faltar (Settings > Pages > Source: GitHub Actions), qual será o endereço final (https://hphevert-alt.github.io/achadinhos-hevert/) e como adicionar um produto novo editando o array de produtos. Não afirme que algo foi publicado se não foi.
