import { Link } from 'react-router-dom';
import useCountUp from '@/components/landing/useCountUp';

const BARS = [
  { h: '40%', d: '0s' },
  { h: '62%', d: '.12s' },
  { h: '50%', d: '.24s' },
  { h: '82%', d: '.36s' },
  { h: '68%', d: '.48s' },
];
const fmt = (n) => Math.round(n).toLocaleString('pt-BR');

export default function DashboardMockup({ to }) {
  const total = useCountUp(124580, { up: 1500, hold: 1500 });
  const he = useCountUp(8920, { up: 1500, hold: 1500 });
  const col = useCountUp(82, { up: 1200, hold: 1800 });
  return (
    <Link to={to} className="mku" aria-label="Conhecer Dashboard de Custo">
      <div className="mku-laptop">
        <div className="mku-dash">
          <div className="mku-dash-hd">
            <span>Custos Mensais — Out 2024</span>
            <span className="mku-dot" />
          </div>
          <div className="mku-dash-chart">
            <div className="mku-bars">
              {BARS.map((b, i) => (
                <span key={i} style={{ height: b.h, animationDelay: b.d }} />
              ))}
            </div>
            <svg className="mku-line" viewBox="0 0 100 40" preserveAspectRatio="none">
              <polyline className="mku-line-path" points="0,33 18,29 34,20 52,24 70,11 88,16 100,6" />
            </svg>
          </div>
          <div className="mku-dash-stats">
            <div>Total <b>R$ {fmt(total)}</b></div>
            <div>Colaboradores <b>{fmt(col)}</b></div>
            <div>Horas extras <b>R$ {fmt(he)}</b></div>
            <div>Faltas <b className="mku-ok">-12%</b></div>
          </div>
        </div>
        <div className="mku-dash-base" />
      </div>
    </Link>
  );
}