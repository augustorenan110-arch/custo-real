import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  TrendingUp, Trophy, Users, Wallet, ScanFace,
  LayoutDashboard, CalendarOff, FileText, Settings, Gift, TrendingDown,
} from 'lucide-react';
import CountUp from '@/components/landing/CountUp';
import { CAMPANHA } from '@/lib/campanha';

const MENU = [
  { icon: LayoutDashboard, label: 'Dashboard', active: true },
  { icon: Users, label: 'Colaboradores' },
  { icon: Wallet, label: 'Folha de Pagamento' },
  { icon: TrendingDown, label: 'Custos da Empresa' },
  { icon: Gift, label: 'Benefícios' },
  { icon: CalendarOff, label: 'Férias e Ausências' },
  { icon: FileText, label: 'Relatórios' },
  { icon: Settings, label: 'Configurações' },
];

const BARS = [
  ['Folha', 42],
  ['Encargos', 63],
  ['FGTS + multa 40%', 88],
];

function Sidebar() {
  return (
    <div className="flex h-full w-[84px] shrink-0 flex-col border-r border-white/10 bg-[#0a1020] py-3">
      <div className="grid h-7 w-7 place-items-center rounded-md bg-gradient-to-br from-primary to-cyan-400 text-[9px] font-bold text-white">CR</div>
      <nav className="mt-3 flex flex-1 flex-col gap-1 overflow-hidden">
        {MENU.map((m, i) => (
          <div
            key={m.label}
            className={`flex items-center gap-1.5 rounded-md px-1.5 py-1 ${m.active ? 'bg-primary/20 text-primary' : 'text-muted-foreground'}`}
          >
            <m.icon className="h-3 w-3 shrink-0" strokeWidth={1.8} />
            <span className="truncate text-[7.5px] font-medium">{m.label}</span>
          </div>
        ))}
      </nav>
      <div className="flex items-center gap-1.5 rounded-md bg-white/5 px-1.5 py-1">
        <span className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 text-[7px] font-bold text-white">RA</span>
        <span className="truncate text-[7.5px] text-foreground">Renan Augusto</span>
      </div>
    </div>
  );
}

function Kpi({ icon: Icon, label, value, accent }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-2">
      <span className={`absolute -right-3 -top-3 h-10 w-10 rounded-full ${accent} opacity-20 blur-xl`} />
      <div className="flex items-center gap-1">
        <motion.span
          className={`grid h-4 w-4 place-items-center rounded-md ${accent}`}
          animate={{ boxShadow: ['0 0 0 0 rgba(34,211,238,0)', '0 0 10px 1px rgba(34,211,238,0.4)', '0 0 0 0 rgba(34,211,238,0)'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        >
          <Icon className="h-2.5 w-2.5 text-white" strokeWidth={2} />
        </motion.span>
        <p className="text-[7.5px] uppercase tracking-wide text-muted-foreground">{label}</p>
      </div>
      <p className="mt-0.5 text-xs font-bold text-foreground">{value}</p>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="flex h-full">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-3">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold tracking-wide text-foreground/80">Dashboard</span>
          <motion.span
            className="h-5 w-5 rounded-full bg-gradient-to-br from-primary/60 to-cyan-400/60"
            animate={{ boxShadow: ['0 0 0 0 rgba(34,211,238,0)', '0 0 8px 1px rgba(34,211,238,0.5)', '0 0 0 0 rgba(34,211,238,0)'] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          />
        </div>

        {/* KPI cards */}
        <div className="grid grid-cols-3 gap-1.5">
          <Kpi icon={Users} label="Funcionários" value="24" accent="bg-primary" />
          <Kpi icon={Wallet} label="Folha/Mês" value="R$ 48,2k" accent="bg-cyan-500" />
          <Kpi icon={ScanFace} label="Pontos Hoje" value="19" accent="bg-emerald-500" />
        </div>

        {/* Cost card */}
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5">
          <div className="flex items-center justify-between">
            <p className="text-[8px] uppercase tracking-[0.16em] text-muted-foreground">Custo para demitir hoje</p>
            <motion.span
              className="flex items-center gap-0.5 rounded-full bg-emerald-500/15 px-1.5 py-0.5 text-[8px] font-semibold text-emerald-300"
              animate={{ scale: [1, 1.06, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <TrendingUp className="h-2.5 w-2.5" /> 42%
            </motion.span>
          </div>
          <p className="text-base font-bold text-cost-tech">
            <CountUp value={CAMPANHA.total} prefix="R$ " decimals={2} loop duration={2} />
          </p>
          <div className="mt-1.5 space-y-1.5">
            {BARS.map(([label, pct], i) => (
              <div key={label}>
                <div className="flex justify-between text-[8px] text-foreground/70">
                  <span>{label}</span>
                  <span>{pct}%</span>
                </div>
                <div className="mt-0.5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-primary to-cyan-400"
                    animate={{ width: [0, `${pct}%`, `${pct}%`, 0] }}
                    transition={{ duration: 4, delay: 0.2 * i, times: [0, 0.35, 0.85, 1], repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ranking */}
        <div className="rounded-xl border border-white/10 bg-white/[0.04] p-2">
          <p className="flex items-center gap-1 text-[8px] uppercase tracking-[0.16em] text-muted-foreground">
            <Trophy className="h-2.5 w-2.5 text-warning" /> Ranking de custo
          </p>
          <div className="mt-1 space-y-0.5">
            {[
              { name: 'Lucas M.', pts: 98 },
              { name: 'Julia R.', pts: 92 },
              { name: 'Marcos A.', pts: 87 },
            ].map((r, i) => (
              <motion.div
                key={r.name}
                className="flex items-center gap-1.5 rounded-md bg-white/5 px-1.5 py-0.5"
                animate={{ y: [0, -1.5, 0] }}
                transition={{ duration: 4, repeat: Infinity, delay: i * 0.5, ease: 'easeInOut' }}
              >
                <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-primary/20 text-[8px] font-semibold text-primary">{i + 1}</span>
                <span className="flex-1 truncate text-[9px] text-foreground">{r.name}</span>
                <span className="flex items-center gap-0.5 text-[9px] font-semibold text-save-tech">
                  <TrendingUp className="h-2.5 w-2.5" /> {r.pts}pts
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LaptopMockup({ className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '120px' });

  return (
    <motion.div
      ref={ref}
      className={`relative mx-auto w-full max-w-[480px] ${className}`}
      style={{ perspective: 1400 }}
      animate={inView ? { y: [0, -10, 0] } : { y: 0 }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ y: -13 }}
    >
      {/* Glow backdrop em camadas */}
      <div className="absolute -inset-10 rounded-[3rem] bg-primary/15 blur-3xl" />
      <div className="absolute -inset-6 rounded-[2.5rem] bg-cyan-500/12 blur-3xl" />
      <div className="absolute -inset-3 rounded-[2rem] bg-emerald-400/8 blur-2xl" />
      <motion.div
        className="absolute -inset-6 rounded-[2.5rem] bg-cyan-400/10 blur-3xl"
        animate={{ opacity: [0.4, 0.75, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Laptop lid (3D tilt) */}
      <motion.div
        className="relative rounded-2xl border border-white/15 bg-gradient-to-b from-[#0c1426] to-[#070d1c] p-2.5 shadow-[0_40px_90px_-28px_rgba(37,99,235,0.6)]"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(6deg)' }}
      >
        <div className="relative overflow-hidden rounded-xl border border-cyan-400/25 bg-[#0a1020] shadow-[inset_0_0_30px_rgba(34,211,238,0.10)]">
          {/* Brilho de emissão da tela */}
          <motion.div
            className="pointer-events-none absolute inset-0 z-20 rounded-xl"
            style={{ boxShadow: 'inset 0 0 24px 2px rgba(34,211,238,0.12)' }}
            animate={{ opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          />
          {/* Vignette interna */}
          <div
            className="pointer-events-none absolute inset-0 z-20 rounded-xl"
            style={{ boxShadow: 'inset 0 0 60px 12px rgba(5,10,20,0.65)' }}
          />
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0c1426] px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-300/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            <span className="ml-2 inline-flex h-5 flex-1 items-center rounded-md bg-white/5 px-2 text-[8.5px] text-muted-foreground">
              app.custoreal.com.br/painel
            </span>
          </div>
          <div className="relative h-[320px] overflow-hidden">
            <Dashboard />
            {/* Cursor simulando uso */}
            <motion.div
              className="pointer-events-none absolute"
              style={{ left: 0, top: 0 }}
              animate={{ x: [120, 220, 160, 260, 120], y: [70, 130, 200, 90, 70] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            >
              <svg width="14" height="16" viewBox="0 0 14 16">
                <path d="M0 0 L0 14 L4 10 L7 16 L9 15 L6 9 L11 9 Z" fill="#ffffff" stroke="#22d3ee" strokeWidth="0.8" />
              </svg>
            </motion.div>
            {/* Reflexo de luz na tela */}
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{ background: 'linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.10) 50%, transparent 65%)' }}
              animate={{ x: ['-30%', '130%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 4 }}
            />
          </div>
        </div>
      </motion.div>

      {/* Laptop base (keyboard deck) */}
      <div
        className="relative mx-auto h-3.5 w-[118%] -translate-x-[7.8%] rounded-b-xl bg-gradient-to-b from-[#1a2236] to-[#0d121f]"
        style={{ transform: 'perspective(600px) rotateX(48deg)' }}
      >
        <div className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-md bg-white/15" />
      </div>
    </motion.div>
  );
}