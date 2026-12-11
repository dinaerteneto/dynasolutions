export type Channel = "negocio" | "ideia" | "empresa" | "recrutador";

export interface Service {
  slug: string;
  title: string;
  tagline: string;
  detail: string;
  channels: Channel[];
  /** Projetos (slugs) que provam o serviço. */
  proof: string[];
}

export const services: Service[] = [
  {
    slug: "whatsapp", title: "Loja e catálogo com pedido no WhatsApp", channels: ["negocio"],
    tagline: "Seu cliente escolhe, monta a sacola e o pedido chega pronto no seu WhatsApp.",
    detail: "Catálogo com fotos, preços e categorias, sacola e pedido fechado no WhatsApp, sem taxa de gateway. Funciona como app no celular do cliente.",
    proof: ["vendapop", "loja-agua"],
  },
  {
    slug: "automacao", title: "Automação e robôs (RPA)", channels: ["negocio", "empresa"],
    tagline: "Tarefas repetidas saem da mão da equipe e passam a rodar sozinhas.",
    detail: "Planilhas, cópia de dados entre sistemas, emissão de documentos, conferências. Mapeio a rotina, automatizo com filas e robôs e deixo log de tudo que rodou.",
    proof: ["busca-medicamentos", "procon-seguros"],
  },
  {
    slug: "sistema", title: "Sistema sob medida para a sua operação", channels: ["negocio"],
    tagline: "Pedidos, entregas, agenda, orçamentos: o sistema que a sua rotina pede.",
    detail: "Do caderno e da planilha para um painel simples, com app para quem está na rua quando precisa. Exemplos reais: entregas, pedido de gás, presença em clube, orçamentos de indústria.",
    proof: ["gestao-entregas", "cremosinho", "checkin", "industria-metais"],
  },
  {
    slug: "site", title: "Sites e páginas de venda", channels: ["negocio", "ideia"],
    tagline: "Página rápida, que aparece no Google e leva para o seu WhatsApp.",
    detail: "Site institucional ou página de venda com SEO, formulário protegido contra spam e hospedagem configurada.",
    proof: ["casadealuguel"],
  },
  {
    slug: "mvp", title: "MVP e Micro-SaaS", channels: ["ideia"],
    tagline: "Da ideia ao produto no ar, com usuários reais, em escopo fechado.",
    detail: "Tech spec acordada, entregas incrementais e um produto que vai para produção: multi-tenant, login, painel, notificações e cobrança quando fizer sentido. Não um protótipo descartável.",
    proof: ["sisnanceiro", "vendapop", "devolutiva-disc"],
  },
  {
    slug: "ia", title: "IA aplicada ao produto", channels: ["ideia", "empresa", "negocio"],
    tagline: "IA que lê documentos, classifica, responde e trabalha dentro do seu sistema.",
    detail: "Leitura de PDFs e extratos, categorização, assistentes no Telegram e WhatsApp, com fallback entre provedores e controle de custo.",
    proof: ["devolutiva-disc", "sisnanceiro", "dyna-apply"],
  },
  {
    slug: "integracao", title: "Integração com ERPs e APIs", channels: ["empresa", "negocio"],
    tagline: "Loja, ERP, PDV, CRM e nota fiscal conversando sem retrabalho.",
    detail: "Webhooks, filas, idempotência e retry. Já integrei Omie, Sankhya, plataformas de e-commerce, CRMs, telemedicina e Procon.",
    proof: ["hub-erp", "beneficios-saude", "ecossistema-editora"],
  },
  {
    slug: "squad", title: "Desenvolvedor sênior sob demanda", channels: ["empresa"],
    tagline: "Engenharia sênior full-stack entrando no seu time ou agência.",
    detail: "Destravo entregas, reviso arquitetura e elevo a barra técnica sem o custo de uma contratação fixa. PHP, Node/TypeScript, Python, Go, Rails, .NET, Kotlin e Flutter.",
    proof: ["ecommerce-b2b", "marketplace-estudios", "busca-medicamentos"],
  },
  {
    slug: "diagnostico", title: "Diagnóstico de arquitetura e código", channels: ["empresa", "ideia"],
    tagline: "Uma leitura independente do seu sistema, com riscos e próximos passos.",
    detail: "Análise de arquitetura, banco de dados e segurança com relatório acionável. A melhor porta de entrada para um trabalho maior.",
    proof: ["procon-seguros", "hub-erp"],
  },
  {
    slug: "infra", title: "Infra, deploy e observabilidade", channels: ["empresa"],
    tagline: "Docker, proxy, backups e logs que mostram o erro antes do cliente.",
    detail: "Ambientes padronizados com Docker e Traefik, HTTPS, backups e Grafana/Loki ou APM. Vários produtos dividindo a mesma infraestrutura sem duplicar configuração.",
    proof: ["ecossistema-editora"],
  },
  {
    slug: "legado", title: "Modernização de sistema legado", channels: ["empresa", "negocio"],
    tagline: "O sistema antigo continua funcionando enquanto melhora por dentro.",
    detail: "Evolução incremental de PHP antigo, Yii 1/2 e afins: correções, novas regras, telas novas e migração de servidor sem parar a operação.",
    proof: ["industria-metais", "fidelidade-postos"],
  },
];

export const channels: Record<Channel, { label: string; short: string; headline: string; cta: { label: string; href: string } }> = {
  negocio: {
    label: "Tenho um negócio", short: "Negócio",
    headline: "Sistema, loja ou automação para a rotina da sua empresa.",
    cta: { label: "Falar no WhatsApp", href: "https://wa.me/5579981393307?text=Ol%C3%A1%2C%20tenho%20um%20neg%C3%B3cio%20e%20quero%20conversar%20sobre%20um%20sistema." },
  },
  ideia: {
    label: "Tenho uma ideia", short: "Ideia",
    headline: "Seu produto construído e colocado no ar, com usuários de verdade.",
    cta: { label: "Contar minha ideia", href: "https://wa.me/5579981393307?text=Ol%C3%A1%2C%20tenho%20uma%20ideia%20de%20produto." },
  },
  empresa: {
    label: "Sou empresa ou agência", short: "Empresa",
    headline: "Engenharia sênior para integrar, escalar e destravar o seu time.",
    cta: { label: "Pedir diagnóstico", href: "/contato?assunto=diagnostico" },
  },
  recrutador: {
    label: "Sou recrutador", short: "Recrutador",
    headline: "Engenheiro de software sênior desde 2007, full-stack, remoto.",
    cta: { label: "Baixar CV (PDF)", href: "/DINAERTE_NETO_CV_2026.pdf" },
  },
};

export const channelOrder: Channel[] = ["negocio", "ideia", "empresa", "recrutador"];
