import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Check, Crown, Infinity as InfinityIcon, Loader2, Zap } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { useMe } from '@/hooks/useMe';
import { useCompany, useEmployees } from '@/hooks/useHr';
import { useToast } from '@/components/ui/use-toast';
import { PLANS, planLabel, trialDaysLeft, isTrialActive } from '@/lib/plan';
import PlanoAtualCard from '@/components/plan/PlanoAtualCard';

export default function Planos() {
  const { data: me } = useMe();
  const { data: company } = useCompany();
  const { data: employees = [] } = useEmployees();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [cycle, setCycle] = useState('monthly');
  const [busy, setBusy] = useState('');

  const ativos = employees.filter((e) => e.active !== false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const checkout = params.get('checkout');
    if (checkout === 'success') {
      toast({ title: 'Pagamento confirmado', description: 'Estamos ativando o seu plano agora.' });
      queryClient.invalidateQueries({ queryKey: ['company'] });
    } else if (checkout === 'cancel') {
      toast({ title: 'Checkout cancelado', description: 'Nenhuma cobrança foi feita.' });
    }
  }, []);

  async function subscribe(plan, priceId) {
    const isFramed = window.self !== window.top;
    const checkoutTab = isFramed ? window.open('', '_blank') : null;
    if (isFramed && !checkoutTab) {
      toast({ variant: 'destructive', title: 'Permita pop-ups para concluir o pagamento' });
      return;
    }
    if (checkoutTab) checkoutTab.opener = null;

    setBusy(priceId);
    try {
      const res = await base44.functions.invoke('planCheckout', {
        price_id: priceId,
        plan,
        cycle,
        company_id: company?.id,
        email: me?.email,
      });
      const url = res?.data?.url;
      if (!url) throw new Error(res?.data?.error || 'Checkout indisponível');
      if (checkoutTab) checkoutTab.location.replace(url);
      else window.location.assign(url);
      return;
    } catch (error) {
      checkoutTab?.close();
      toast({
        variant: 'destructive',
        title: 'Checkout indisponível',
        description: error?.response?.data?.error || error?.message || 'Tente novamente em instantes.',
      });
    } finally {
      setBusy('');
    }
  }

  return (
    <div className="space-y-5">
      <div className="text-center">
        <h1 className="text-2xl font-semibold">Planos Custo Real</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {company ? planLabel(company) : 'Escolha o plano da sua empresa.'}
        </p>
        {isTrialActive(company) && (
          <p className="mt-1 text-xs text-primary">Faltam {trialDaysLeft(company)} dia(s) do seu teste PREMIUM.</p>
        )}
      </div>

      {company && <PlanoAtualCard company={company} usados={ativos.length} />}

      <div className="flex justify-center">
        <div className="glass inline-flex rounded-full p-1 text-sm">
          {[
            ['monthly', 'Mensal'],
            ['yearly', 'Anual'],
          ].map(([v, label]) => (
            <button
              key={v}
              onClick={() => setCycle(v)}
              className={`rounded-full px-4 py-1.5 transition ${
                cycle === v ? 'bg-primary text-primary-foreground font-medium' : 'text-muted-foreground'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        {PLANS.map((p) => {
          const price = p[cycle];
          const isEmpresarial = p.id === 'empresarial';
          const isPremium = p.id === 'premium';
          return (
            <div
              key={p.id}
              className={`glass relative flex flex-col rounded-2xl p-5 ${
                isPremium ? 'border-primary/50 glow' : isEmpresarial ? 'border-amber-400/40' : ''
              }`}
            >
              {p.badge && (
                <span
                  className={`absolute -top-2.5 left-5 rounded-full px-3 py-0.5 text-[11px] font-semibold ${
                    isEmpresarial ? 'bg-amber-400 text-black' : 'bg-primary text-primary-foreground'
                  }`}
                >
                  {p.badge}
                </span>
              )}
              <div className="flex items-center gap-2">
                {isEmpresarial ? (
                  <InfinityIcon className="h-5 w-5 text-amber-400" />
                ) : isPremium ? (
                  <Crown className="h-5 w-5 text-primary" />
                ) : (
                  <Zap className="h-5 w-5 text-muted-foreground" />
                )}
                <h2 className="text-sm font-semibold">{p.name}</h2>
              </div>
              <p className="text-xs text-muted-foreground">{p.tagline}</p>
              <p className="mt-4 font-display text-3xl font-bold">{price.label.split('/')[0]}</p>
              <p className="text-xs text-muted-foreground">
                {price.label.split('/')[1] ? `por ${price.label.split('/')[1]}` : ''}
              </p>
              <p className="mt-2 text-[11px] font-semibold text-foreground/80">{p.limite_label}</p>
              {isEmpresarial && p.copy && (
                <p className="mt-2 text-[11px] leading-relaxed text-muted-foreground">{p.copy}</p>
              )}
              <ul className="mt-4 space-y-2 text-xs text-foreground/75">
                {p.perks.map((x) => {
                  const item = typeof x === 'string' ? { text: x } : x;
                  return (
                    <li key={item.text} className={`flex gap-2 ${item.highlight ? 'font-bold text-foreground' : ''}`}>
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-success" /> {item.text}
                    </li>
                  );
                })}
              </ul>
              <Button
                className="mt-5 w-full"
                variant={isEmpresarial ? 'default' : isPremium ? 'default' : 'outline'}
                disabled={busy === price.priceId}
                onClick={() => subscribe(p.id, price.priceId)}
              >
                {busy === price.priceId && <Loader2 className="h-4 w-4 animate-spin" />} Assinar {p.name}
              </Button>
              {isEmpresarial && p.footerCopy && (
                <p className="mt-2 text-[10px] leading-relaxed text-muted-foreground">{p.footerCopy}</p>
              )}
            </div>
          );
        })}
      </div>

      <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
        Pagamento processado pelo Stripe. Ao assinar pelo aplicativo das lojas, a cobrança é feita pela Apple App
        Store ou Google Play (RevenueCat), com os mesmos identificadores de produto. Cancelamento a qualquer
        momento; o acesso segue até o fim do período pago.
      </p>
    </div>
  );
}