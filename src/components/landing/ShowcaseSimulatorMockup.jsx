import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';

const IMG = 'https://base44.app/api/apps/6ad9f17a4227cd1a92e98f25/files/mp/public/6ad9f17a4227cd1a92e98f25/5e57d1e44666384623fc0029c7ee922d_card03-custo-demitir.jpeg';
const TARGET = 5460.98;

// Conta de R$ 0,00 até R$ 5.460,98 em 2s, pausa 2s e reinicia — loop infinito.
function useCountUp() {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    let start = null;
    let phase = 'count';
    let holdUntil = 0;
    const tick = (t) => {
      if (start === null) start = t;
      if (phase === 'count') {
        const p = Math.min((t - start) / 2000, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(TARGET * eased);
        if (p >= 1) {
          phase = 'hold';
          holdUntil = t + 2000;
        }
      } else if (t >= holdUntil) {
        phase = 'count';
        start = null;
        setVal(0);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return val;
}

export default function ShowcaseSimulatorMockup({ to }) {
  const v = useCountUp();
  const valStr = v.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  return (
    <Link to={to} className="sim3-wrap" aria-label="Conhecer Simulador de Demissão">
      <div className="sim3-frame">
        <Image src={IMG} alt="Tela com o custo para demitir hoje" className="sim3-photo" fittingType="fill" loading="lazy" />
        {/* Banner verde "teste grátis" — fade-in em loop */}
        <div className="sim3-overlay sim3-banner" aria-hidden="true" />
        {/* Card vermelho "CUSTO PARA DEMITIR HOJE" — pulso leve + brilho vermelho */}
        <div className="sim3-overlay sim3-redpulse" aria-hidden="true" />
        {/* Valor animado (conta até R$ 5.460,98) sobre o valor destacado */}
        <div className="sim3-overlay sim3-value" aria-hidden="true">R$ {valStr}</div>
        {/* Botão azul "ATUALIZAR ROSTO" — brilho passando a cada 3s */}
        <div className="sim3-overlay sim3-shimmer" aria-hidden="true" />
        {/* Toggle verde "Ativo" de Lançar Falta — pisca verde/cinza */}
        <div className="sim3-overlay sim3-toggle" aria-hidden="true" />
      </div>
    </Link>
  );
}