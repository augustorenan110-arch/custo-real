import { Link } from 'react-router-dom';
import ShowcaseSimulatorMockup from '@/components/landing/ShowcaseSimulatorMockup';

/** 3º card da landing (Simulador de Demissão) — visual dark premium dedicado.
 *  Não altera os 2 primeiros cards. */
export default function ShowcaseSimulatorCard({ item, index }) {
  return (
    <li className="pg2-item">
      <article className="sim3-card relative flex flex-1 flex-col gap-3 overflow-hidden p-6">
        <div className="sim3-glow" />
        <div className="sim3-circuit" />
        <span className="sim3-badge">PREMIUM</span>

        <ul className="pg2-pills relative z-[1]">
          <li className="pg2-pill pg2-pill--index">{String(index + 1).padStart(2, '0')}</li>
          <li>
            <Link to={item.tagTo} className="pg2-pill">
              {item.tag}
            </Link>
          </li>
        </ul>

        <div className="relative z-[1] flex flex-1 flex-col gap-3">
          <h3 className="sim3-name">
            <Link to={item.to}>{item.name}</Link>
          </h3>
          <p className="sim3-copy">{item.copy}</p>

          <figure className="pg2-media pg2-media--simulator mt-auto">
            <ShowcaseSimulatorMockup to={item.to} />
          </figure>
        </div>
      </article>
    </li>
  );
}