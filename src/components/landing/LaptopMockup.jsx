import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';
import { TrendingUp, Trophy, Users, Wallet, ScanFace } from 'lucide-react';
import CountUp from '@/components/landing/CountUp';
import { CAMPANHA } from '@/lib/campanha';

const RANK = [
  { name: 'Lucas M.', pts: 98 },
  { name: 'Julia R.', pts: 92 },
  { name: 'Marcos A.', pts: 87 },
];

const BARS = [
  ['Folha', 42],
  ['Encargos', 68],
  ['FGTS + multa 40%', 88],
];

function Dashboard() {
  return (
    <div className="flex h-full flex-col gap-3 p-4">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-5 w-5 rounded-md bg-primary/80" />
          <span className="text-[11px] font-semibold tracking-wide text-foreground/80">
            Custo Real · Painel
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-10 rounded-full bg-white/10" />
          <span className="h-2 w-6 rounded-full bg-white/10" />
          <span className="h-6 w-6 rounded-full bg-primary/30" />
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { icon: Users, label: 'Funcionários', value: '24' },
          { icon: Wallet, label: 'Folha/mês', value: 'R$ 48,2k' },
          { icon: ScanFace, label: 'Pontos hoje', value: '19' },
        ].map((k) => (
          <div key={k.label} className="rounded-xl border border-white/10 bg-white/5 p-2.5">
            <k.icon className="h-3.5 w-3.5 text-primary" strokeWidth={1.8} />
            <p className="mt-1.5 text-[9px] uppercase tracking-wide text-muted-foreground">{k.label}</p>
            <p className="text-sm font-bold text-foreground">{k.value}</p>
          </div>
        ))}
      </div>

      {/* Cost chart */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
        <p className="text-[9px] uppercase tracking-[0.18em] text-muted-foreground">Custo para demitir hoje</p>
        <p className="text-xl font-bold text-cost-tech">
          <CountUp value={CAMPANHA.total} prefix="R$ " decimals={2} />
        </p>
        <div className="mt-2 space-y-2">
          {BARS.map(([label, pct], i) => (
            <div key={label}>
              <div className="flex justify-between text-[9px] text-foreground/70">
                <span>{label}</span>
                <span>{pct}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1.1, delay: 0.15 * i, ease: 'easeOut' }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Ranking */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
        <p className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
          <Trophy className="h-3 w-3 text-warning" /> Ranking de custo
        </p>
        <div className="mt-2 space-y-1.5">
          {RANK.map((r, i) => (
            <div key={r.name} className="flex items-center gap-2 rounded-lg bg-white/5 px-2 py-1.5">
              <span className="grid h-5 w-5 place-items-center rounded-full bg-primary/20 text-[10px] font-semibold text-primary">
                {i + 1}
              </span>
              <span className="flex-1 text-[11px] text-foreground">{r.name}</span>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-save-tech">
                <TrendingUp className="h-3 w-3" /> {r.pts}pts
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function LaptopMockup({ className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '120px' });
  const [pulse, setPulse] = useState(0);

  useEffect(() => {
    if (!inView) return undefined;
    const t = setInterval(() => setPulse((v) => (v + 1) % 3), 3200);
    return () => clearInterval(t);
  }, [inView]);

  return (
    <motion.div
      ref={ref}
      className={`relative mx-auto w-full max-w-[440px] ${className}`}
      animate={inView ? { y: [0, -8, 0] } : { y: 0 }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <div className="absolute -inset-6 rounded-[2rem] bg-primary/20 blur-3xl" />
      {/* Laptop lid */}
      <div className="relative rounded-2xl border border-white/15 bg-[#0d0d10] p-3 shadow-[0_30px_80px_-24px_rgba(37,99,235,0.55)]">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[#111114]">
          {/* Browser chrome */}
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0d0d10] px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="ml-2 inline-flex h-5 flex-1 items-center rounded-md bg-white/5 px-2 text-[9px] text-muted-foreground">
              app.custoreal.com.br/painel
            </span>
          </div>
          <div className="h-[330px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={pulse}
                className="h-full"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <Dashboard />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      {/* Laptop base */}
      <div className="relative mx-auto h-3 w-[112%] -translate-x-[5.3%] rounded-b-xl bg-[#1a1a1e]">
        <div className="absolute left-1/2 top-0 h-1 w-16 -translate-x-1/2 rounded-b-md bg-white/10" />
      </div>
    </motion.div>
  );
}