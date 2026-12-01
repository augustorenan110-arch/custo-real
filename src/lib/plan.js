// Planos, teste gratuito e assinaturas do Custo Real.
// Os IDs abaixo são os lookup_keys criados no Stripe.
export const TRIAL_DAYS = 7;

/** Plano gratuito: 7 dias de teste e no máximo 3 funcionários. */
export const TRIAL_PLAN = {
  plan: 'trial_premium',
  limite: 3,
};

export const FREE_LIMIT = 3;

const PLANOS_GRATIS = ['trial_premium', 'gratis_7dias'];

export const PLANS = [
  {
    id: 'starter',
    name: 'STARTER',
    tagline: 'Para equipes pequenas',
    badge: null,
    monthly: { priceId: 'custo_real_starter_monthly', price: 29.9, label: 'R$ 29,90/mês' },
    yearly: { priceId: 'custo_real_starter_yearly', price: 297, label: 'R$ 297/ano' },
    limite_funcionarios: 5,
    limite_label: 'Até 5 funcionários',
    cta: 'Começar',
    perks: ['Ponto facial com prova de vida', 'Ranking de custo real', 'Suporte por chat'],
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    tagline: 'Custo real completo',
    badge: 'MAIS USADO',
    popular: true,
    monthly: { priceId: 'custo_real_premium_monthly', price: 59.9, label: 'R$ 59,90/mês' },
    yearly: { priceId: 'custo_real_premium_yearly', price: 597, label: 'R$ 597/ano' },
    limite_funcionarios: 50,
    limite_label: 'Até 50 funcionários por empresa',
    cta: 'Começar',
    perks: [
      'Até 50 funcionários por empresa',
      'Simulador de rescisão ilimitado',
      'Relatório para contador em PDF/Excel',
      'Alerta inteligente de passivo',
      'Suporte prioritário no WhatsApp',
    ],
  },
  {
    id: 'empresarial',
    name: 'EMPRESARIAL',
    tagline: 'Funcionários ilimitados',
    badge: 'ILIMITADO',
    monthly: { priceId: 'custo_real_empresarial_monthly', price: 99.9, label: 'R$ 99,90/mês' },
    yearly: { priceId: 'custo_real_empresarial_yearly', price: 997, label: 'R$ 997/ano' },
    limite_funcionarios: null,
    limite_label: 'Cadastro ilimitado de funcionários',
    cta: 'QUERO ILIMITADO',
    copy: 'Chega de travar seu crescimento. Cadastre quantos funcionários quiser, sem limite e sem pagar por funcionário.',
    footerCopy:
      'Por menos de R$ 3,33 por dia, você libera sua empresa inteira. É menos que um café. E evita um passivo trabalhista de milhares de reais.',
    perks: [
      { text: 'Cadastro ilimitado de funcionários', highlight: true },
      'Tudo do Premium',
      'Liberação ilimitada para adicionar funcionários sem travar',
      'Relatórios avançados + Exportação ilimitada',
      'Suporte VIP',
    ],
  },
];

export const trialEndDate = (from = new Date()) => {
  const d = new Date(from);
  d.setDate(d.getDate() + TRIAL_DAYS);
  return d.toISOString();
};

export const trialDaysLeft = (company) => {
  if (!company?.trial_ends_at) return 0;
  const ms = new Date(company.trial_ends_at).getTime() - Date.now();
  return Math.max(0, Math.ceil(ms / 86400000));
};

/** Plano gratuito (teste de 7 dias) — sem assinatura paga. */
export const isFree = (company) => !company?.plano_atual || PLANOS_GRATIS.includes(company.plano_atual);

/** Empresa liberada para testes pelo Super Admin: nunca bloqueia por pagamento. */
export const isEmpresaTeste = (company) => !!company?.is_empresa_teste;

export const isTrialActive = (company) => isFree(company) && trialDaysLeft(company) > 0;

/** Teste grátis vencido: holerites e recursos liberados ficam bloqueados.
 *  Empresa de teste (is_empresa_teste) nunca bloqueia. */
export const freeBloqueado = (company) => !isEmpresaTeste(company) && isFree(company) && trialDaysLeft(company) <= 0;

export const trialExpired = (company) => freeBloqueado(company);

/** PREMIUM liberado (assinatura, teste PREMIUM em andamento ou empresa de teste). */
export const hasPremium = (company) =>
  isEmpresaTeste(company) || isTrialActive(company) || company?.plano_atual === 'premium' || company?.plano_atual === 'empresarial';

/** Limite de funcionários: 3 no teste, 5 no STARTER, 50 no PREMIUM, ilimitado no EMPRESARIAL/empresa de teste. */
export const limiteFuncionarios = (company) => {
  if (isEmpresaTeste(company)) return null;
  if (isFree(company)) return FREE_LIMIT;
  if (company?.plano_atual === 'empresarial') return null;
  if (company?.plano_atual === 'premium') return 50;
  if (company?.plano_atual === 'starter') return 5;
  return company?.limite_funcionarios ?? 5;
};

export const limiteAtingido = (company, total = 0) => {
  const limite = limiteFuncionarios(company);
  return limite !== null && total >= limite;
};

/** Plano para o qual fazer upgrade quando o limite é atingido. */
export const upgradeTarget = (company) => {
  const p = company?.plano_atual;
  if (isFree(company) || p === 'starter') return PLANS.find((x) => x.id === 'premium');
  if (p === 'premium') return PLANS.find((x) => x.id === 'empresarial');
  return null;
};

/** Mensagem de bloqueio exibida ao tentar cadastrar além do limite. */
export const mensagemLimite = (company) => {
  if (isFree(company))
    return {
      titulo: `Você atingiu o limite de ${FREE_LIMIT} funcionários do teste.`,
      corpo: 'Faça upgrade para o Premium (até 50) por R$ 59,90 ou Empresarial Ilimitado por R$ 99,90.',
    };
  if (company?.plano_atual === 'starter')
    return {
      titulo: 'Você atingiu o limite de 5 funcionários do plano Starter.',
      corpo: 'Faça upgrade para o Premium (até 50) por R$ 59,90 ou Empresarial Ilimitado por R$ 99,90.',
    };
  if (company?.plano_atual === 'premium')
    return {
      titulo: 'Você atingiu o limite de 50 funcionários do plano Premium.',
      corpo: 'Faça upgrade para o Empresarial Ilimitado por R$ 99,90.',
    };
  return null;
};

export const planLabel = (company) => {
  if (isEmpresaTeste(company)) return 'PREMIUM · Teste (liberado)';
  if (isTrialActive(company)) return `Teste PREMIUM · faltam ${trialDaysLeft(company)} dia(s)`;
  if (company?.plano_atual === 'empresarial') return 'EMPRESARIAL ativo';
  if (company?.plano_atual === 'premium') return 'PREMIUM ativo';
  if (company?.plano_atual === 'starter') return 'STARTER ativo';
  return 'Teste grátis';
};