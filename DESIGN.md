---
name: Dyna Solutions
description: Consultoria de engenharia de software em noite índigo, com marca generativa por perfil e prova por resultado medido.
colors:
  night: "#0e1024"
  raised: "#141733"
  raised-2: "#1b1f40"
  line: "#262a4d"
  line-2: "#363b66"
  mist: "#ece9f7"
  soft: "#a3a6c7"
  iris: "#7a3fee"
  azure: "#4a7cff"
  sea: "#00c2b3"
  lime: "#b7f15a"
  solar: "#ffd84d"
  recruiter: "#8fb0ff"
  danger: "#ff8a8a"
typography:
  display:
    fontFamily: "Albert Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.4rem, 4.4vw, 3.9rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Albert Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, 5vw, 4.2rem)"
    fontWeight: 650
    lineHeight: 1.02
    letterSpacing: "-0.025em"
  lede:
    fontFamily: "Albert Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.1rem, 1.4vw, 1.25rem)"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Albert Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Albert Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  meta:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "0.8rem"
    fontWeight: 400
    letterSpacing: "0.04em"
  numeral:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontWeight: 500
    letterSpacing: "-0.02em"
rounded:
  chip: "8px"
  field: "12px"
  card: "16px"
  panel: "20px"
  pill: "999px"
spacing:
  tight: "8px"
  stack: "16px"
  block: "28px"
  section-y: "72px"
components:
  button-primary:
    backgroundColor: "{colors.solar}"
    textColor: "{colors.night}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.mist}"
    textColor: "{colors.night}"
  button-ghost:
    textColor: "{colors.mist}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "52px"
  panel:
    backgroundColor: "{colors.raised}"
    rounded: "{rounded.panel}"
    padding: "24px"
  input:
    backgroundColor: "{colors.night}"
    textColor: "{colors.mist}"
    rounded: "{rounded.field}"
---

# Design System: Dyna Solutions

## Overview

**Creative North Star: "A assinatura que se calcula"**

Site de um consultor sênior de engenharia de software. Quem chega quer saber, em segundos, se ele resolve o problema e se já provou isso antes. Por isso o sistema é sóbrio, escuro e técnico, e a prova vem em números medidos ligados a cases reais.

A identidade é generativa. Um seed de texto (o perfil do visitante: Negócio, Ideia, Empresa ou Recrutador) gera a marca em espiral, o campo de pontos do fundo e a cor de acento. Trocar o perfil recalcula os três juntos. Nenhuma forma decorativa é ilustração solta: todas vêm de `src/lib/gen.ts`.

Modo: Persuade na home, serviços, produtos e contato; Experience nos cases.

## Colors

Base em noite índigo, nunca preto puro. Superfícies sobem em degraus `night` → `raised` → `raised-2`, com bordas `line` / `line-2`.

- **mist** `#ece9f7`: texto principal e títulos.
- **soft** `#a3a6c7`: texto secundário, ledes, metadados. Tom azulado, nunca cinza neutro.
- **Harmonia generativa** (`iris`, `azure`, `sea`, `lime`, `solar`): só em marcas, no campo de pontos e como acento por perfil.
- **Acento por perfil** (`--accent`): Negócio = `solar`, Ideia = `lime`, Empresa = `sea`, Recrutador = `recruiter`. Botão principal, foco, seleção de texto, caret e item ativo leem `--accent`, nunca uma cor fixa.
- **danger** `#ff8a8a`: campo inválido e mensagem de erro do formulário.
- **Status**: `sea` = no ar; `solar` = piloto ou em desenvolvimento; `azure` = open source.

## Typography

Uma família de texto, **Albert Sans** (variável, self-hosted), em todos os papéis: títulos 650 com tracking -0.025em e `text-wrap: balance`; corpo 400 em 1.0625rem/1.6 com `text-wrap: pretty`.

**JetBrains Mono** só para dado e medida: números de resultado, contagens, anos, setor e stack em metadados, telefone. Nunca como costume "técnico" em prosa.

Títulos não têm rótulo acima (eyebrow). Quando uma página precisa de um dado curto (ex.: "12 projetos em produção"), ele vem como linha `meta` abaixo do lede.

## Layout

- Container `.wrap` de até 1240px com 24px de respiro lateral.
- Hero da home em duas colunas: manchete, lede e ações à esquerda; seletor "Quem é você?" e painel "Resultados medidos" à direita. Em mobile, uma coluna.
- Coleções são **linhas** (resultados, serviços, trajetória) separadas por `line`, não grades de cards iguais.
- Cases e produtos: imagem ou marca gerada à esquerda; texto em Contexto / Problema / O que fiz à direita.
- Seções separadas por borda `line` de largura total, com mais espaço acima do título que abaixo.

## Elevation & Depth

Profundidade por degrau de superfície e borda, não por sombra. Painéis são `raised` com borda `line` de 1px. O campo de pontos fica atrás do conteúdo, na metade direita dos cabeçalhos, com opacidade reduzida.

## Shapes

- **pill 999px**: botões, chips de stack, filtros, status.
- **panel 20px**: painéis do hero, contato, fechamento de página.
- **card 16px**: imagens e marcas de case.
- **field 12px**: campos de formulário.
- **chip 8px**: anel de foco e elementos pequenos.
- A marca em espiral é o único elemento orgânico.
- **Logo (DS)**: símbolo fixo, `src/components/Logo.astro`, no cabeçalho, rodapé e favicon. Não muda com o perfil. A espiral fica no seletor de perfil, nos serviços e nos cases. Arquivos em `brand/4-ds/`.

## Components

- **Botão principal**: pílula `--accent` com texto `night`; hover vira `mist`. Um por bloco.
- **Botão fantasma**: pílula transparente com borda `line-2`; hover com borda `mist`.
- **Seletor de perfil**: grupo de pílulas dentro de um painel; ativo em `--accent`. Muda `data-canal` no `<html>` e destaca os serviços daquele perfil.
- **Linha de resultado**: marca gerada, número em mono, descrição, setor · case em `meta`, seta para o case.
- **Linha de serviço**: marca, título, frase, "Feito em" com links para os cases, botão "Conversar".
- **Status**: ponto colorido + texto (`.status[data-status]`).
- **PageHead**: título, lede, linha `meta` opcional, slot de ações; campo de pontos à direita.
- Ícones e setas são SVG desenhados (`Arrow.astro`), nunca glifos.

## Do's and Don'ts

**Do**
- Ligar todo número de resultado ao case que o prova.
- Manter clientes sob sigilo anônimos, identificados só pelo setor.
- Ler `--accent` para tudo que depende do perfil.
- Gerar formas decorativas a partir do seed, via `src/lib/gen.ts`.
- Respeitar `prefers-reduced-motion`: o campo de pontos fica parado.

**Don't**
- Não usar rótulo/eyebrow acima de título.
- Não usar gradiente em texto, glass decorativo ou barra lateral em caixa arredondada.
- Não usar sombra dura deslocada nem brilho colorido.
- Não usar mono em prosa.
- Não montar a página como grade de cards iguais de ícone + título + texto.
- Não usar cinza neutro para texto secundário; use `soft`.
