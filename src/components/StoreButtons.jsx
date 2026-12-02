import { Check, Globe } from 'lucide-react';

/** Bloco "100% Web": o Custo Real roda no navegador, sem baixar nada. */
export default function StoreButtons() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-10 text-center sm:px-8">
      <div className="mx-auto inline-flex max-w-full items-center justify-center gap-3 rounded-2xl border border-success/30 bg-success/10 px-5 py-4 text-left">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-success/20 text-success">
          <Globe className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="break-words text-sm font-bold leading-snug text-foreground">
            100% Web — Sem download
          </p>
          <p className="mt-0.5 inline-flex flex-wrap items-center gap-1.5 text-xs text-foreground/70">
            <Check className="h-3.5 w-3.5 text-success" />
            Funciona direto no navegador, sem precisar baixar nada
          </p>
        </div>
      </div>
    </section>
  );
}