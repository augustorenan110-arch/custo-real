import { Link } from 'react-router-dom';
import useCountUp from '@/components/landing/useCountUp';

const ITEMS = [
  'Aviso prévio 30 dias • R$ 2.200,00',
  'FGTS + Multa 40% • R$ 1.980,50',
  'Férias proporcionais • R$ 1.280,48',
];
const fmt = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function RescisaoMockup({ to }) {
  const v = useCountUp(5460.98, { up: 2000, hold: 2000 });
  return (
    <Link to={to} className="mku" aria-label="Conhecer Simulador de Demissão">
      <div className="mku-phone mku-resc">
        <div className="mku-screen mku-resc-screen">
          <div className="mku-resc-particles" aria-hidden="true">
            <span style={{ left: '12%', animationDelay: '0s' }} />
            <span style={{ left: '38%', animationDelay: '1.1s' }} />
            <span style={{ left: '64%', animationDelay: '2.2s' }} />
            <span style={{ left: '84%', animationDelay: '3.1s' }} />
          </div>
          <div className="mku-resc-pill">⚠ Alerta de Custo</div>
          <div className="mku-resc-value">R$ {fmt(v)}</div>
          <div className="mku-resc-label">Valor estimado de rescisão</div>
          <ul className="mku-resc-list">
            {ITEMS.map((t, i) => (
              <li key={i} style={{ animationDelay: `${0.2 + i * 0.3}s` }}>{t}</li>
            ))}
          </ul>
          <span className="mku-resc-btn">Baixar Detalhamento</span>
        </div>
      </div>
    </Link>
  );
}