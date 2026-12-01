import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import FacialMockup from '@/components/landing/mockups/FacialMockup';
import DashboardMockup from '@/components/landing/mockups/DashboardMockup';
import RescisaoMockup from '@/components/landing/mockups/RescisaoMockup';

const MOCKUPS = {
  facial: FacialMockup,
  dashboard: DashboardMockup,
  simulator: RescisaoMockup,
};

export default function ShowcaseCard({ item, index }) {
  const card = useRef(null);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const wrap = entry.target.closest('.pg2-item');
        if (wrap) wrap.classList.add('pg2-play');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    if (card.current) observer.observe(card.current);
    return () => observer.disconnect();
  }, []);
  const Mock = MOCKUPS[item.kind] || DashboardMockup;
  return (
    <li className="pg2-item">
      <article ref={card} className="pg2-card">
        <ul className="pg2-pills">
          <li className="pg2-pill pg2-pill--index">{String(index + 1).padStart(2, '0')}</li>
          <li><Link to={item.tagTo} className="pg2-pill">{item.tag}</Link></li>
        </ul>
        <div className="pg2-body">
          <h3 className="pg2-name"><Link to={item.to}>{item.name}</Link></h3>
          <p className="pg2-copy">{item.copy}</p>
          <figure className={`pg2-media pg2-media--${item.kind}`}>
            <Mock to={item.to} />
          </figure>
        </div>
      </article>
    </li>
  );
}