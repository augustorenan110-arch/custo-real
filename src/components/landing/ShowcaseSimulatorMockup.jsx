import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { showcaseItems } from '@/components/landing/showcaseItems';

const FRAMES = showcaseItems.map((it) => ({ src: it.image, alt: it.alt }));
const INTERVAL = 2600;

export default function ShowcaseSimulatorMockup({ to }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % FRAMES.length), INTERVAL);
    return () => clearInterval(id);
  }, []);
  return (
    <Link to={to} className="sim-combo" aria-label="Conhecer o Custo Real">
      <div className="sim-combo-stage">
        {FRAMES.map((f, idx) => (
          <Image
            key={idx}
            src={f.src}
            alt={f.alt}
            className={`sim-combo-slide${idx === i ? ' is-active' : ''}`}
            fittingType="fit"
            loading="lazy"
          />
        ))}
      </div>
    </Link>
  );
}