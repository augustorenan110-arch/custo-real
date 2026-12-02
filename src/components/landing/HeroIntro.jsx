import { Link } from 'react-router-dom';
import { ArrowRight, PlayCircle, ShieldCheck } from 'lucide-react';

export default function HeroIntro({ startTo }) {
  return (
    <div className="min-w-0 text-center">
      <span className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-2 text-xs font-medium leading-relaxed text-landing-link">
        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        100% Web • Sem download • Plataforma 100% segura
      </span>
      <h1 className="landing-hero-title font-tech mx-auto mt-7 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[60px]">
        Custo Real - <span className="text-primary">Gestão inteligente. Controle total da sua empresa.</span>
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
        Gestão de Pessoas e Custos com Inteligência Artificial — acesse de qualquer computador ou celular, sem instalar nada.
      </p>
      <div className="mx-auto mt-8 grid w-full max-w-md grid-cols-2 items-stretch gap-3">
        <Link to={startTo} className="landing-primary inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-xl px-2 py-3 text-sm font-bold leading-snug text-primary-foreground">
          Testar grátis <ArrowRight className="hidden h-4 w-4 shrink-0 min-[380px]:block" aria-hidden="true" />
        </Link>
        <a href="#planos" className="tech-card inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-xl px-2 py-3 text-sm font-semibold leading-snug text-foreground">
          <PlayCircle className="hidden h-4 w-4 shrink-0 text-landing-link min-[380px]:block" aria-hidden="true" /> Assinar agora
        </a>
      </div>
      <p className="mx-auto mt-6 max-w-md text-xs leading-6 text-muted-foreground">
        Funciona direto no navegador • LGPD compliant • Suporte 24/7
      </p>
    </div>
  );
}