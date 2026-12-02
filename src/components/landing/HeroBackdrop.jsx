import { motion } from 'framer-motion';
import { useMemo } from 'react';

// Fundo vivo do Hero: gradiente azul/verde que se move + partículas de poeira tecnológica.
// Camada absoluta, sem interferir no conteúdo (pointer-events-none).
export default function HeroBackdrop() {
  const particulas = useMemo(
    () =>
      Array.from({ length: 14 }, () => ({
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.4,
        delay: Math.random() * 8,
        dur: 9 + Math.random() * 8,
        op: 0.18 + Math.random() * 0.3,
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 20% 10%, rgba(37,99,235,0.20), transparent 70%), radial-gradient(ellipse 55% 45% at 85% 90%, rgba(0,255,184,0.12), transparent 70%)',
        }}
        animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      {particulas.map((p, i) => (
        <motion.span
          key={i}
          className="absolute bottom-0 rounded-full bg-cyan-300"
          style={{ left: `${p.left}%`, width: p.size, height: p.size, opacity: p.op }}
          animate={{ y: [0, -260], opacity: [0, p.op, 0] }}
          transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: 'easeOut' }}
        />
      ))}
    </div>
  );
}