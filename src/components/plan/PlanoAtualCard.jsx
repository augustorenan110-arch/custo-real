import { Link } from 'react-router-dom';
import { Crown, Infinity as InfinityIcon, Sparkles, Users } from 'lucide-react';
import {
  planLabel,
  limiteFuncionarios,
  trialDaysLeft,
  isTrialActive,
  isEmpresaTeste,
} from '@/lib/plan';

/** Resumo "Plano atual" com barra de progresso de funcionários usados/limite. */
export default function PlanoAtualCard({ company, usados = 0 }) {
  if (!company) return null;
  const limite = limiteFuncionarios(company);
  const ilimitado = limite === null;
  const dias = trialDaysLeft(company);
  const emTrial = isTrialActive(company);
  const teste = isEmpresaTeste(company);

  const pct = ilimitado ? 6 : limite ? Math.min(100, Math.round((usados / limite) * 100)) : 0;
  const perto = !ilimitado && limite && usados / limite >= 0.8;

  return (
    <div className="glass rounded-2xl p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {ilimitado ? (
            <InfinityIcon className="h-5 w-5 text-primary" />
          ) : emTrial ? (
            <Sparkles className="h-5 w-5 text-primary" />
          ) : (
            <Crown className="h-5 w-5 text-primary" />
          )}
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Plano atual</p>
            <p className="text-sm font-semibold">{planLabel(company)}</p>
          </div>
        </div>
        <Link
          to="/planos"
          className="rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium transition hover:border-primary/60"
        >
          Ver planos
        </Link>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs">
          <span className="flex items-center gap-1.5 text-muted-foreground">
            <Users className="h-3.5 w-3.5" /> Funcionários
          </span>
          <span className="font-semibold text-foreground">
            {ilimitado ? `${usados} usados` : `${usados} de ${limite} usados`}
          </span>
        </div>
        <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-white/10">
          <div
            className={`h-full rounded-full transition-all ${perto ? 'bg-warning' : 'bg-primary'}`}
            style={{ width: `${ilimitado ? 100 : pct}%` }}
          />
        </div>
        {ilimitado && (
          <p className="mt-1.5 text-[11px] text-primary">Ilimitado · cadastre quantos funcionários quiser.</p>
        )}
        {!ilimitado && perto && (
          <p className="mt-1.5 text-[11px] text-warning">
            Você está perto do limite. Considere um upgrade para não travar o cadastro.
          </p>
        )}
      </div>

      {(emTrial || teste) && dias > 0 && (
        <p className="mt-3 text-[11px] text-primary">
          {dias === 1 ? 'Falta 1 dia' : `Faltam ${dias} dias`} do seu teste PREMIUM.
        </p>
      )}
    </div>
  );
}