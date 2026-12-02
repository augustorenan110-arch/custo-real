import { motion } from 'framer-motion';
import { useMemo } from 'react';

// Fundo vivo do Hero: gradiente azul/verde em movimento, seta de crescimento
// neon ao fundo e partículas tecnológicas subtis.
export default function HeroBackdrop() {
  const particulas = useMemo(
    () =>
      Array.from({ length: 22 }, () => {
        const cores = ['#22d3ee', '#2563eb', '#00FFB8'];
        return {
          left: Math.random() * 100,
          size: 1.5 + Math.random() * 3.5,
          delay: Math.random() * 9,
          dur: 11 + Math.random() * 10,
          drift: (Math.random() - 0.5) * 40,
          op: 0.25 + Math.random() * 0.45,
          cor: cores[Math.floor(Math.random() * cores.length)],
          twinkle: 2.5 + Math.random() * 3,
          startBottom: Math.random() * 30,
        };
      }),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Gradiente vivo */}
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 20% 10%, rgba(37,99,235,0.20), transparent 70%), radial-gradient(ellipse 55% 45% at 85% 90%, rgba(0,255,184,0.12), transparent 70%)',
        }}
        animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Seta de crescimento neon (top-right, atrás do notebook) */}
      <svg
        className="absolute right-0 top-0 h-56 w-56 opacity-60 sm:h-72 sm:w-72"
        viewBox="0 0 200 200"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="arrowStroke" x1="0" y1="200" x2="200" y2="0">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.9" />
          </linearGradient>
          <filter id="arrowGlow" x="-40%" y="-40%" width="180%" height="180%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <motion.path
          d="M16 180 C 60 160, 90 120, 120 90 S 168 48, 184 36"
          stroke="url(#arrowStroke)"
          strokeWidth={3}
          strokeLinecap="round"
          filter="url(#arrowGlow)"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: [0, 1], opacity: [0, 1] }}
          transition={{ duration: 3.2, repeat: Infinity, repeatDelay: 2, ease: 'easeInOut' }}
        />
        {/* Ponta da seta */}
        <motion.path
          d="M184 36 L168 40 L178 52 Z"
          fill="#22d3ee"
          filter="url(#arrowGlow)"
          animate={{ opacity: [0.4, 1, 0.4], scale: [1, 1.25, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '184px 44px' }}
        />
        {/* Brilho passando na ponta a cada 3s */}
        <motion.circle
          cx={184}
          cy={36}
          r={6}
          fill="#00FFB8"
          filter="url(#arrowGlow)"
          animate={{ opacity: [0, 0.9, 0], r: [4, 12, 4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.5 }}
        />
      </svg>

      {/* Partículas tecnológicas sofisticadas */}
      {particulas.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            bottom: `${p.startBottom}%`,
            width: p.size,
            height: p.size,
            background: p.cor,
            boxShadow: `0 0 ${p.size * 3}px ${p.size}px ${p.cor}`,
          }}
          animate={{
            y: [0, -300],
            x: [0, p.drift, 0],
            opacity: [0, p.op, p.op, 0],
            scale: [0.6, 1.2, 0.8, 1],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeOut',
            times: [0, 0.3, 0.7, 1],
          }}
        >
          <motion.span
            className="block h-full w-full rounded-full"
            style={{ background: p.cor }}
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: p.twinkle, repeat: Infinity, ease: 'easeInOut' }}
          />
        </motion.span>
      ))}
    </div>
  );
}