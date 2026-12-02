import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { TrendingUp, Trophy, Users, Wallet, ScanFace, Activity } from 'lucide-react';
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

// Série do gráfico de área (custo ao longo do tempo).
const SERIE = [22, 28, 25, 34, 40, 38, 52, 60, 72];

function AreaChart() {
  const w = 260;
  const h = 70;
  const pad = 4;
  const max = Math.max(...SERIE);
  const pts = SERIE.map((v, i) => {
    const x = pad + (i / (SERIE.length - 1)) * (w - pad * 2);
    const y = h - pad - (v / max) * (h - pad * 2);
    return [x, y];
  });
  const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${pts[pts.length - 1][0].toFixed(1)} ${h - pad} L${pts[0][0].toFixed(1)} ${h - pad} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-full w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#22d3ee" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3b82ff" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
      </defs>
      <motion.path
        d={area}
        fill="url(#areaFill)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.6 }}
      />
      <motion.path
        d={line}
        fill="none"
        stroke="url(#lineStroke)"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.6, ease: 'easeInOut' }}
      />
      {pts.map((p, i) => (
        <motion.circle
          key={i}
          cx={p[0]}
          cy={p[1]}
          r={i === pts.length - 1 ? 3 : 1.6}
          fill="#22d3ee"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4 + i * 0.12, duration: 0.3 }}
        />
      ))}
    </svg>
  );
}

function Kpi({ icon: Icon, label, value, accent }) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/[0.04] p-2.5 backdrop-blur-sm">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      <span className={`absolute -right-3 -top-3 h-12 w-12 rounded-full ${accent} opacity-20 blur-xl`} />
      <div className="flex items-center gap-1.5">
        <motion.span
          className={`grid h-5 w-5 place-items-center rounded-md ${accent}`}
          animate={{ boxShadow: ['0 0 0 0 rgba(34,211,238,0.0)', '0 0 12px 1px rgba(34,211,238,0.45)', '0 0 0 0 rgba(34,211,238,0.0)'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Icon className="h-3 w-3 text-white" strokeWidth={2} />
        </motion.span>
        <p className="text-[8.5px] uppercase tracking-wide text-muted-foreground">{label}</p>
      </div>
      <p className="mt-1 text-sm font-bold text-foreground">{value}</p>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="flex h-full flex-col gap-2.5 p-3.5">
      {/* Top bar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid h-5 w-5 place-items-center rounded-md bg-gradient-to-br from-primary to-cyan-400 text-[9px] font-bold text-white">CR</span>
          <span className="text-[10px] font-semibold tracking-wide text-foreground/80">Custo Real · Painel</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-5 w-16 rounded-md bg-white/5" />
          <motion.span
            className="h-5 w-5 rounded-full bg-gradient-to-br from-primary/60 to-cyan-400/60"
            animate={{ boxShadow: ['0 0 0 0 rgba(34,211,238,0.0)', '0 0 8px 1px rgba(34,211,238,0.5)', '0 0 0 0 rgba(34,211,238,0.0)'] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          />
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-3 gap-2">
        <Kpi icon={Users} label="Funcionários" value="24" accent="bg-primary" />
        <Kpi icon={Wallet} label="Folha/mês" value="R$ 48,2k" accent="bg-cyan-500" />
        <Kpi icon={ScanFace} label="Pontos hoje" value="19" accent="bg-emerald-500" />
      </div>

      {/* Cost chart + area */}
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <p className="text-[8.5px] uppercase tracking-[0.18em] text-muted-foreground">Custo para demitir hoje</p>
          <span className="flex items-center gap-1 text-[8.5px] text-cyan-300">
            <Activity className="h-2.5 w-2.5" /> ao vivo
          </span>
        </div>
        <p className="text-lg font-bold text-cost-tech">
          <CountUp value={CAMPANHA.total} prefix="R$ " decimals={2} loop duration={2} />
        </p>
        <div className="mt-1 h-12">
          <AreaChart />
        </div>
        <div className="mt-2 space-y-1.5">
          {BARS.map(([label, pct], i) => (
            <div key={label}>
              <div className="flex justify-between text-[8.5px] text-foreground/70">
                <span>{label}</span>
                <span>{pct}%</span>
              </div>
              <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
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
      <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm">
        <p className="flex items-center gap-1.5 text-[8.5px] uppercase tracking-[0.18em] text-muted-foreground">
          <Trophy className="h-3 w-3 text-warning" /> Ranking de custo
        </p>
        <div className="mt-2 space-y-1">
          {RANK.map((r, i) => (
            <motion.div
              key={r.name}
              className="flex items-center gap-2 rounded-lg bg-white/5 px-2 py-1"
              animate={{ y: [0, -1.5, 0] }}
              transition={{ duration: 4, repeat: Infinity, delay: i * 0.5, ease: 'easeInOut' }}
            >
              <span className="grid h-4 w-4 place-items-center rounded-full bg-primary/20 text-[9px] font-semibold text-primary">{i + 1}</span>
              <span className="flex-1 text-[10px] text-foreground">{r.name}</span>
              <span className="flex items-center gap-1 text-[10px] font-semibold text-save-tech">
                <TrendingUp className="h-2.5 w-2.5" /> {r.pts}pts
              </span>
            </motion.div>
          ))}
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
      className={`relative mx-auto w-full max-w-[460px] ${className}`}
      style={{ perspective: 1400 }}
      animate={inView ? { y: [0, -10, 0] } : { y: 0 }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ y: -13 }}
    >
      {/* Glow backdrop */}
      <div className="absolute -inset-8 rounded-[2.5rem] bg-primary/20 blur-3xl" />
      <div className="absolute -inset-4 rounded-[2rem] bg-cyan-500/10 blur-2xl" />

      {/* Laptop lid (3D tilt) */}
      <motion.div
        className="relative rounded-2xl border border-white/15 bg-gradient-to-b from-[#0c1426] to-[#070d1c] p-2.5 shadow-[0_40px_90px_-28px_rgba(37,99,235,0.6)]"
        style={{ transformStyle: 'preserve-3d', transform: 'rotateX(6deg)' }}
      >
        {/* Inner screen bezel */}
        <div className="overflow-hidden rounded-xl border border-cyan-400/20 bg-[#0a1020]">
          {/* Browser chrome */}
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-[#0c1426] px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-300/70" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
            <span className="ml-2 inline-flex h-5 flex-1 items-center rounded-md bg-white/5 px-2 text-[8.5px] text-muted-foreground">
              app.custoreal.com.br/painel
            </span>
          </div>
          <div className="relative h-[336px] overflow-hidden">
            <Dashboard />
            {/* Cursor simulando uso */}
            <motion.svg
              className="pointer-events-none absolute left-0 top-0 h-full w-full"
              viewBox="0 0 300 280"
              initial={{ opacity: 0.9 }}
              animate={{ x: [40, 180, 120, 220, 40], y: [60, 120, 200, 90, 60] }}
              transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            >
              <path d="M0 0 L0 14 L4 10 L7 16 L9 15 L6 9 L11 9 Z" fill="#ffffff" stroke="#22d3ee" strokeWidth="0.8" />
            </motion.svg>
            {/* Reflexo de luz passando na tela */}
            <motion.div
              className="pointer-events-none absolute inset-0"
              style={{ background: 'linear-gradient(115deg, transparent 35%, rgba(255,255,255,0.10) 50%, transparent 65%)' }}
              animate={{ x: ['-30%', '130%'] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', repeatDelay: 4 }}
            />
          </div>
        </div>
      </motion.div>

      {/* Laptop base (keyboard deck, perspective trapezoid) */}
      <div
        className="relative mx-auto h-3.5 w-[118%] -translate-x-[7.8%] rounded-b-xl bg-gradient-to-b from-[#1a2236] to-[#0d121f]"
        style={{ transform: 'perspective(600px) rotateX(48deg)' }}
      >
        <div className="absolute left-1/2 top-0 h-1.5 w-20 -translate-x-1/2 rounded-b-md bg-white/15" />
        <div className="absolute inset-x-0 -bottom-1 h-1.5 rounded-b-lg bg-black/40" />
      </div>
    </motion.div>
  );
}