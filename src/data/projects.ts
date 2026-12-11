export type ProjectKind = "produto" | "cliente" | "consultoria";
export type ProjectStatus = "no-ar" | "piloto" | "em-desenvolvimento" | "open-source";

export interface Project {
  slug: string;
  name: string;
  kind: ProjectKind;
  status: ProjectStatus;
  /** Ano em que o trabalho começou (ou período). */
  year: string;
  /** Setor em linguagem simples, usado no bilhete de origem. */
  sector: string;
  context: string;
  challenge: string;
  solution: string;
  result: string;
  stack: string[];
  screenshot?: string;
  url?: string;
  repo?: string;
}

export const statusLabel: Record<ProjectStatus, string> = {
  "no-ar": "No ar",
  piloto: "Piloto",
  "em-desenvolvimento": "Em desenvolvimento",
  "open-source": "Open source",
};

export const kindLabel: Record<ProjectKind, string> = {
  produto: "Produto Dyna",
  cliente: "Projeto de cliente",
  consultoria: "Consultoria",
};

export const projects: Project[] = [
  // ── Produtos Dyna ──────────────────────────────────────────────
  {
    slug: "sisnanceiro", name: "Sisnanceiro", kind: "produto", status: "no-ar", year: "2018–2026", sector: "Finanças pessoais",
    context: "Educação financeira com o Método das Jarras e IA.",
    challenge: "Gestão financeira pessoal completa, multi-conta, com IA e o calendário financeiro brasileiro.",
    solution: "Laravel 12 + React + PostgreSQL em módulos DDD. IA categoriza lançamentos, importa extratos e responde pelo Telegram. RLS no banco isola cada conta.",
    result: "Em produção com dashboard, extrato, cartão de crédito, metas e bot no Telegram para lançar gastos conversando.",
    stack: ["Laravel", "React", "PostgreSQL", "Redis", "LLM", "Telegram"],
    screenshot: "/sisnanceiro-jarras.webp",
  },
  {
    slug: "vendapop", name: "VendaPop", kind: "produto", status: "no-ar", year: "2025–2026", sector: "Varejo",
    context: "Loja e catálogo online com pedido fechado no WhatsApp.",
    challenge: "Cada lojista com catálogo, sacola e checkout próprios, sem gateway de pagamento.",
    solution: "Laravel 12 + React + PWA com Use Cases e Repositories. Multi-loja por tenant, Web Push, reCAPTCHA e integração com WhatsApp.",
    result: "SaaS em produção: o cliente monta a sacola e o pedido chega pronto no WhatsApp da loja. Funciona como app no celular.",
    stack: ["Laravel", "React", "TypeScript", "MySQL", "PWA", "WhatsApp"],
    screenshot: "/portfolio-vestezap.png", url: "https://vendapop.com.br/",
  },
  {
    slug: "cremosinho", name: "Cremosinho do Gás", kind: "produto", status: "no-ar", year: "2026", sector: "Revenda de gás",
    context: "App de pedido de gás para revendas, com o andamento do pedido na tela do cliente.",
    challenge: "Cliente, atendente e entregador vendo o mesmo pedido, cada revenda com seu endereço.",
    solution: "PWA instalável (cliente, painel e entregador) com backend próprio, uma revenda por endereço e tela de novidades a cada versão.",
    result: "Em uso, com versões publicadas e changelog para o cliente final.",
    stack: ["PWA", "React", "TypeScript", "Docker"],
    screenshot: "/cremosinho-app.webp", url: "https://cremosinho.dynasolutions.com.br",
  },
  {
    slug: "checkin", name: "Checkin", kind: "produto", status: "no-ar", year: "2026", sector: "Esporte",
    context: "Presença de atletas de um clube de futebol infantil em Aracaju, antes controlada em papel.",
    challenge: "Saber quem vem antes do jogo, quem veio, quem faltou e quem nunca aparece.",
    solution: "PWA com pré-check-in do responsável, check-in no campo funcionando offline, eventos recorrentes, push de aviso e lembrete.",
    result: "Versão 1.0 em uso pelo clube, com relatório dos quatro números que importam para o treinador.",
    stack: ["PWA", "Offline-first", "Web Push", "Docker"],
    screenshot: "/checkin-app.webp",
  },
  {
    slug: "casadealuguel", name: "Casa de Aluguel", kind: "produto", status: "no-ar", year: "2021–2026", sector: "Imóveis",
    context: "Portal de imóveis para alugar no Nordeste, nascido como Casa de Temporada.",
    challenge: "Ter oferta de imóveis desde o primeiro dia, sem depender só de anúncios cadastrados à mão.",
    solution: "Yii 2 com motor de coleta de anúncios públicos, filtro por estado, moderação de anúncios, rotinas agendadas e newsletter.",
    result: "No ar, migrando de temporada para aluguel residencial nos 9 estados do Nordeste.",
    stack: ["PHP", "Yii 2", "MySQL", "Scrapers", "Cron"],
    screenshot: "/casadealuguel-home.webp", url: "https://casadealuguel.com.br",
  },
  {
    slug: "devolutiva-disc", name: "Devolutiva DISC", kind: "produto", status: "piloto", year: "2026", sector: "Coaching",
    context: "Coach envia o relatório DISC do cliente e recebe uma devolutiva pronta em PDF.",
    challenge: "Ler o relatório com IA sem gastar duas vezes no mesmo arquivo e sem cair quando um provedor falha.",
    solution: "Cadeia de modelos com fallback (Claude, Gemini, OpenRouter), reaproveitamento por hash do conteúdo e validação antes de qualquer custo de IA.",
    result: "Em piloto com coaches.",
    stack: ["Python", "LLM", "Agno", "PDF", "Docker"],
    screenshot: "/disc-home.webp",
  },
  {
    slug: "dyna-apply", name: "DynaApply", kind: "produto", status: "em-desenvolvimento", year: "2026", sector: "Carreira",
    context: "Diagnóstico de currículo e versão otimizada para filtros ATS, para profissionais brasileiros.",
    challenge: "Ler currículos em PDF e Word e sugerir ajustes para a vaga sem inventar experiência.",
    solution: "Laravel 12 + React com InertiaJS, painel em Filament, parsing de documentos e IA, login com LinkedIn.",
    result: "Em desenvolvimento.",
    stack: ["Laravel 12", "React", "InertiaJS", "Filament", "LLM"],
    screenshot: "/dynaapply-home.webp",
  },
  {
    slug: "listunsub", name: "listunsub", kind: "produto", status: "open-source", year: "2026", sector: "E-mail",
    context: "Biblioteca e CLI open source (MIT) para higiene de descadastro de e-mail.",
    challenge: "Saber quais remetentes aceitam descadastro em um clique sem abrir e-mail por e-mail.",
    solution: "Biblioteca Go sem dependências que lê os cabeçalhos List-Unsubscribe (RFC 2369 e 8058) e CLI que varre a caixa no Gmail e no Outlook.",
    result: "Publicado no GitHub, versão 0.8.",
    stack: ["Go", "CLI", "Gmail API", "Outlook", "MIT"],
    screenshot: "/listunsub-cli.webp",
    repo: "https://github.com/dinaerteneto/listunsub",
  },

  // ── Projetos de cliente ────────────────────────────────────────
  {
    slug: "marketplace-estudios", name: "Marketplace de estúdios criativos", kind: "cliente", status: "no-ar", year: "2026", sector: "Audiovisual",
    context: "Marketplace de aluguel de estúdios, equipamentos e serviços criativos.",
    challenge: "Geolocalização, chat, agenda e pagamento num produto só, do zero.",
    solution: "Flutter (web + mobile), Supabase, BLoC e Google Maps. Atuei na arquitetura, backend, frontend e definição técnica.",
    result: "Em produção com anúncios, busca por localização e reservas.",
    stack: ["Flutter", "Supabase", "Google Maps", "BLoC"],
  },
  {
    slug: "fidelidade-postos", name: "Programa de fidelidade para postos", kind: "cliente", status: "no-ar", year: "2017–2026", sector: "Postos de combustível",
    context: "Fidelidade para postos: abastece, acumula pontos, troca por prêmios.",
    challenge: "Sistema legado em Yii 1.1 / PHP 5.6 precisando de evolução e integração com bombas.",
    solution: "API REST para as bombas, crédito por abastecimento, catálogo de resgate e painel administrativo.",
    result: "Estável em produção, com app mobile integrado pela API.",
    stack: ["PHP", "Yii 1.1", "MySQL", "REST"],
    screenshot: "/fidelidade-vitrine.webp",
  },
  {
    slug: "gestao-entregas", name: "Gestão de entregas para distribuidora", kind: "cliente", status: "no-ar", year: "2024–2025", sector: "Distribuição",
    context: "Gestão de entregas: clientes, entregadores, produtos e rotas.",
    challenge: "Tirar a operação de entrega da planilha e do caderno.",
    solution: "Laravel 11 + Filament 3 com importação de clientes, formas de pagamento e cadastro de entregadores.",
    result: "Operação de entregas centralizada num painel.",
    stack: ["Laravel", "Filament", "MySQL", "Docker"],
    screenshot: "/entregas-clientes.webp",
  },
  {
    slug: "industria-metais", name: "Sistema de orçamentos para indústria de metais", kind: "cliente", status: "no-ar", year: "2015–2026", sector: "Indústria",
    context: "Sistema legado de orçamentos, pedidos e encomendas de uma indústria de metais.",
    challenge: "Evoluir um PHP antigo (Smarty, jQuery 1.3) sem parar a operação.",
    solution: "Correções e novas regras (orçamento editável, código de produto sugerido por categoria e metal), novo painel React de encomendas e migração de servidor.",
    result: "Versões frequentes com changelog, operação sem parada.",
    stack: ["PHP", "MySQL", "React", "Docker"],
    screenshot: "/industria-orcamento.webp",
  },
  {
    slug: "loja-agua", name: "Loja online de distribuidora de água", kind: "cliente", status: "no-ar", year: "2021–2024", sector: "Distribuidora de água",
    context: "Loja online de distribuidora de água.",
    challenge: "Vender online respeitando horário de funcionamento e formas de pagamento da distribuidora.",
    solution: "Yii 2 com catálogo, pedidos, horário de funcionamento, formas de pagamento e painel administrativo.",
    result: "Pedidos online integrados à rotina da distribuidora.",
    stack: ["PHP", "Yii 2", "MySQL", "Docker"],
    screenshot: "/agua-loja.webp",
  },

  // ── Consultoria (anonimizada) ──────────────────────────────────
  {
    slug: "hub-erp", name: "Hub de integração e-commerce ↔ ERP", kind: "consultoria", status: "no-ar", year: "2025–2026", sector: "Varejo",
    context: "Rede varejista com loja virtual, ERP e PDVs que não conversavam entre si.",
    challenge: "Sincronizar milhões de registros entre plataforma de e-commerce, ERP e pontos de venda sem perder transação.",
    solution: "Hub em Rails 8 desenhado do zero como tech lead, com Solid Queue e Solid Cable para filas e eventos, e PostgreSQL para payloads variáveis.",
    result: "Sincronização confiável sem infraestrutura extra de mensageria.",
    stack: ["Ruby on Rails 8", "Solid Queue", "PostgreSQL", "Docker"],
  },
  {
    slug: "beneficios-saude", name: "API de benefícios de saúde", kind: "consultoria", status: "no-ar", year: "2025–2026", sector: "Saúde",
    context: "Planos, parceiros, vouchers e integrações de uma operação de benefícios de saúde.",
    challenge: "Integrar ERP, telemedicina, clube de vantagens e e-commerce com consistência.",
    solution: "Clean Architecture em Rails 8 (Controllers → Services → Adapters → Providers), pub/sub para sincronizar planos em background, JWT para cliente, parceiro e corretor.",
    result: "Em produção integrando 4+ sistemas externos com sincronização bidirecional.",
    stack: ["Ruby on Rails", "Solid Queue", "JWT", "PostgreSQL"],
  },
  {
    slug: "ecommerce-b2b", name: "E-commerce B2B", kind: "consultoria", status: "no-ar", year: "2025–2026", sector: "Distribuição",
    context: "Loja B2B de uma distribuidora, com API e frontend separados.",
    challenge: "Regras de venda para empresas (catálogo, preço e pedido) numa experiência moderna.",
    solution: "API em Rails e frontend em Next.js, cada um em seu repositório.",
    result: "Loja B2B entregue em duas camadas independentes.",
    stack: ["Ruby on Rails", "Next.js", "TypeScript"],
  },
  {
    slug: "busca-medicamentos", name: "Busca de medicamentos", kind: "consultoria", status: "no-ar", year: "2023–2024", sector: "Saúde / farmácia",
    context: "Catálogo de medicamentos de uma healthtech.",
    challenge: "Busca rápida e relevante num catálogo grande, com a fonte da verdade no Postgres.",
    solution: "ETL em Python sincronizando Postgres → Typesense em jobs no Kubernetes, e camada de busca em Nuxt 3 com adapters escolhidos em runtime. Também automatizei com RPA tarefas de uma equipe de 5 pessoas.",
    result: "Busca nova em produção; a rotina manual da equipe deixou de existir.",
    stack: ["Python", "Typesense", "Nuxt 3", "Kubernetes", "AWS"],
  },
  {
    slug: "procon-seguros", name: "Integração de reclamações para seguradora", kind: "consultoria", status: "no-ar", year: "2025–2026", sector: "Seguros",
    context: "Seguradora recebendo reclamações de 8 fontes diferentes de Procon.",
    challenge: "Juntar 8 formatos num fluxo só, com rastreio de cada protocolo.",
    solution: "Integração .NET com padrão Strategy/Mapper, robôs RPA, resiliência HTTP com Polly e APM completo.",
    result: "8 fontes sincronizadas, com rastreio de ponta a ponta e credenciais fora da URL.",
    stack: ["C#", ".NET", "Polly", "Elastic APM", "SQL Server"],
  },
  {
    slug: "logistica-reversa", name: "Plataforma de logística reversa", kind: "consultoria", status: "no-ar", year: "2026", sector: "Reciclagem",
    context: "Empresa de compliance ambiental com vários serviços internos.",
    challenge: "Dezenas de serviços chamando uns aos outros, cada um com seu cliente HTTP.",
    solution: "Biblioteca única de conectores assíncronos em Python, com autenticação por conector, retry e logging padronizados.",
    result: "Serviços internos falando pela mesma camada, com versão por escopo.",
    stack: ["Python", "Async HTTP", "Microsserviços"],
  },
  {
    slug: "ecossistema-editora", name: "Infra de um ecossistema de 10+ produtos", kind: "consultoria", status: "no-ar", year: "2026", sector: "Educação / editora",
    context: "Empresa com mais de 10 produtos, cada um com sua própria configuração de servidor.",
    challenge: "Parar de duplicar banco, cache e logs por projeto, e emitir nota fiscal sem ponto único de falha.",
    solution: "Docker + Traefik como proxy único, PostgreSQL, Redis, Grafana e Loki compartilhados; integração com ERP Omie por webhooks e filas, com idempotência e retry.",
    result: "Notas e ordens de serviço emitidas automaticamente, erros rastreáveis em produção.",
    stack: ["Laravel", "Docker", "Traefik", "Grafana", "Loki", "Omie"],
  },
];

export const byKind = (kind: ProjectKind) => projects.filter((p) => p.kind === kind);
