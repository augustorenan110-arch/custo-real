import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, PlayCircle, ShieldCheck } from 'lucide-react';

export default function HeroIntro({ startTo }) {
  return (
    <div className="min-w-0 text-center">
      <span className="inline-flex max-w-full items-center justify-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-2 text-xs font-medium leading-relaxed text-landing-link">
        <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
        100% Web • Sem download • Plataforma 100% segura
      </span>
      <h1 className="landing-hero-title font-tech mx-auto mt-7 max-w-2xl text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[60px]">
        <motion.span
          className="text-white"
          animate={{ textShadow: ['0 0 0 rgba(255,255,255,0)', '0 0 16px rgba(255,255,255,0.25)', '0 0 0 rgba(255,255,255,0)'] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          Custo Real - Gestão inteligente.
        </motion.span>{' '}
        <motion.span
          className="text-primary"
          animate={{ textShadow: ['0 0 0 rgba(37,99,235,0)', '0 0 18px rgba(37,99,235,0.45)', '0 0 0 rgba(37,99,235,0)'] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          Controle total da sua empresa.
        </motion.span>
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
        Gerencie pessoas, controle custos, acompanhe resultados e tome decisões melhores com Inteligência Artificial.
      </p>
      <div className="mx-auto mt-8 grid w-full max-w-md grid-cols-2 items-stretch gap-3">
        <motion.div
          className="relative overflow-hidden rounded-xl"
          animate={{ scale: [1, 1.015, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Link
            to={startTo}
            className="relative inline-flex min-h-12 min-w-0 w-full items-center justify-center gap-2 rounded-xl px-2 py-3 text-sm font-bold leading-snug"
            style={{ background: '#00FFB8', color: '#04121a' }}
          >
            Testar grátis <ArrowRight className="hidden h-4 w-4 shrink-0 min-[380px]:block" aria-hidden="true" />
            <motion.span
              className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3"
              style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)' }}
              animate={{ x: ['0%', '420%'] }}
              transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 0.6, ease: 'easeInOut' }}
            />
          </Link>
        </motion.div>
        <motion.a
          href="#planos"
          className="tech-card relative inline-flex min-h-12 min-w-0 items-center justify-center gap-2 rounded-xl px-2 py-3 text-sm font-semibold leading-snug text-foreground"
          animate={{ boxShadow: ['0 0 0 0 rgba(37,99,235,0)', '0 0 0 2px rgba(34,211,238,0.55)', '0 0 0 0 rgba(37,99,235,0)'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <PlayCircle className="hidden h-4 w-4 shrink-0 text-landing-link min-[380px]:block" aria-hidden="true" /> Assinar agora
        </motion.a>
      </div>
      <p className="mx-auto mt-6 max-w-md text-xs leading-6 text-muted-foreground">
        ✓ Funciona direto no navegador • LGPD compliant • Suporte 24/7
      </p>
    </div>
  );
}