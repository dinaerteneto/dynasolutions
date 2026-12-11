---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/portfolio.astro","src/pages/servicos.astro","src/pages/produtos.astro","src/pages/sobre.astro","src/pages/contato.astro"]
---

# Surface: dynasolutions.com.br (site inteiro, home como superfície principal)

Mode: Persuade (home, serviços, produtos, contato); Experience-leaning on cases.
Audiences: dono de pequeno negócio, founder, empresa/agência tech, recrutador (PRODUCT.md).
Action: agendar diagnóstico / falar no WhatsApp / formulário; recrutador: baixar CV.
Proof: resultados medidos de cases (8 fontes de Procon num fluxo, rotina de 5 pessoas automatizada, 10+ produtos numa infra, milhões de registros sincronizados), produtos no ar, carreira desde 2007.
Constraints: confidencialidade de clientes (PRODUCT.md); formulário PHP + reCAPTCHA v3 intactos; rotas existentes continuam respondendo.
Owner feedback (binding): sobriedade e confiança de consultor; prova por resultado; moderno/tech; fundo escuro. Rejeitou o painel de cotovelos por "não parecer site de consultor".

## Direction contract

THESIS: Uma identidade generativa sóbria: a marca da Dyna é um traço paramétrico que se regenera a partir de um seed, e cada case ganha a própria marca derivada do seu nome, como assinatura de um sistema feito sob medida. Recusa o site de consultor com foto, cards de ícone e faixa de logos, e recusa o painel colorido anterior.

OWN-WORLD: Fundo night field (#0E1024) com superfícies #141733 e linhas #262A4D; texto mist (#ECE9F7) e secundário #A3A6C7. Harmonia iris #7A3FEE, azure #4A7CFF, sea #00C2B3, lime #B7F15A, solar #FFD84D aparece só nas marcas geradas, no campo de pontos e no acento de ação (um tom por canal). Albert Sans neutra para tudo; JetBrains Mono só para números e códigos. Cantos 14–20px, bordas de 1px, sem sombras pesadas, sem degradê em texto.

STORY: Em um olhar: consultor sênior (Dinaerte Neto, desde 2007), o que resolve (integração, automação, produto), prova em números medidos. O visitante escolhe quem é, a marca se regenera e a oferta e a ação se ajustam; ele agenda diagnóstico, chama no WhatsApp ou baixa o CV.

FIRST VIEWPORT: Topo: marca gerada + "Dinaerte Neto · Dyna Solutions", links, chip "Sistemas no ar 05" e botão "Agendar diagnóstico". Esquerda: manchete grande em duas linhas (a segunda em mist mais escuro), lede curta, botão de ação no acento do canal + botão contorno "Ver resultados". Direita: campo de pontos em ondas gerado pelo seed atrás de dois painéis: "Quem é você?" com 4 opções que regeneram a marca, e "Resultados medidos" com 3 números em mono ligados aos cases.

FORM: catalog world generative-parametric-identity, desafiante adotado pelo usuário na rodada 3 (veredito original: declined). seed:08a6217b3268823a
Signature interaction: trocar o canal regenera a marca, o campo de pontos e o acento juntos, sem recarregar. Motion grammar: o campo de pontos ondula devagar em repouso; troca de canal faz uma transição curta (400ms, ease-out) do campo; reduced-motion mostra um quadro estático.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved
- Sisnanceiro fora do ar (2026-12-11): link removido do site e da loja; card ainda diz "Em produção" e chip "Sistemas no ar 05" o conta.
- Screenshots faltando: DynaApply, Devolutiva DISC, Cremosinho, Checkin, listunsub (marcas geradas cobrem a ausência).
