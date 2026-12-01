import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Crown, Infinity as InfinityIcon, Zap } from 'lucide-react';
import { PLANS } from '@/lib/plan';

export default function PlansSection({ startTo }) {
  const [cycle, setCycle] = useState('monthly');

  const card = (plan) => {
    const price = plan[cycle];
    const isEmpresarial = plan.id === 'empresarial';
    const isPremium = plan.id === 'premium';
    return (
      <motion.div
        className={`tech-card relative flex flex-col rounded-2xl p-5 text-center ${
          isPremium ? 'border-primary glow' : isEmpresarial ? 'border-amber-400/50' : ''
        }`}
        whileHover={{ y: -4 }}
        transition={{ duration: 0.25 }}
      >
        {plan.badge && (
          <span
            className={`absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
              isEmpresarial
                ? 'bg-amber-400 text-black'
                : 'bg-primary text-primary-foreground'
            }`}
          >
            {plan.badge}
          </span>
        )}
        <div className="flex items-center justify-center gap-2">
          {isEmpresarial ? (
            <InfinityIcon className="h-5 w-5 text-amber-400" />
          ) : isPremium ? (
            <Crown className="h-5 w-5 text-primary" />
          ) : (
            <Zap className="h-5 w-5 text-muted-foreground" />
          )}
          <h3 className="font-tech text-sm font-bold uppercase tracking-wider">{plan.name}</h3>
        </div>
        <p className="mt-1 text-[11px] text-muted-foreground">{plan.tagline}</p>
        <p className="mt-4 font-tech text-4xl font-extrabold">{price.label.split('/')[0]}</p>
        <p className="text-xs text-muted-foreground">
          {cycle === 'monthly' ? 'por mês, cancele quando quiser' : 'por ano · 2 meses grátis'}
        </p>
        <p className="mt-1 text-[11px] font-semibold text-foreground/80">{plan.limite_label}</p>

        {isEmpresarial && plan.copy && (
          <p className="mt-3 text-[11px] leading-relaxed text-foreground/65">{plan.copy}</p>
        )}

        <ul className="mt-4 space-y-2.5 text-left text-sm text-foreground/75">
          {plan.perks.map((p) => {
            const item = typeof p === 'string' ? { text: p } : p;
            return (
              <li key={item.text} className={`flex items-start gap-2 ${item.highlight ? 'font-bold text-foreground' : ''}`}>
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-save-tech" /> {item.text}
              </li>
            );
          })}
        </ul>

        <Link
          to={startTo}
          className={`mt-6 block rounded-xl px-5 py-3 text-center text-sm font-bold ${
            isEmpresarial
              ? 'bg-amber-400 text-black hover:bg-amber-300'
              : isPremium
                ? 'cta-green glow'
                : 'border border-white/20 text-foreground/90 hover:border-primary/60'
          }`}
        >
          {plan.cta || 'Começar'}
        </Link>

        {isEmpresarial && plan.footerCopy && (
          <p className="mt-3 text-[10px] leading-relaxed text-foreground/55">{plan.footerCopy}</p>
        )}
      </motion.div>
    );
  };

  return (
    <section id="planos" className="lazy-section mx-auto max-w-6xl scroll-mt-24 px-5 py-16 sm:px-8 lg:py-20">
      <h2 className="font-tech text-center text-2xl font-bold sm:text-3xl">Planos</h2>
      <p className="mt-3 text-center text-sm text-foreground/65">
        7 dias grátis no PREMIUM, sem cartão. Cancele quando quiser.
      </p>

      <div className="mt-6 flex justify-center">
        <div className="tech-card inline-flex rounded-full p-1 text-sm">
          {[
            ['monthly', 'Mensal'],
            ['yearly', 'Anual (-20%)'],
          ].map(([v, label]) => (
            <button
              key={v}
              onClick={() => setCycle(v)}
              className={`rounded-full px-5 py-1.5 transition ${
                cycle === v ? 'bg-primary font-semibold text-primary-foreground' : 'text-muted-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {PLANS.map((p) => card(p))}
      </div>

      <p className="mt-6 text-center text-sm leading-relaxed text-foreground/70">
        Sua empresa cresceu? Seu plano tem que acompanhar. O Premium te atende até 50 funcionários. Mas se você quer
        crescer sem travar, o Empresarial é pra você: R$ 99,90 e funcionários ilimitados. Sem pegadinha. Sem cobrar por
        funcionário. Sem travar seu RH.
      </p>

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Teste de 7 dias no PREMIUM sem cartão. Depois, a partir de R$ 29,90/mês. Cancele em 1 clique.
      </p>
    </section>
  );
}