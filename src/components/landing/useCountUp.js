import { useEffect, useRef, useState } from 'react';

// Conta de 0 até `target` em `up` ms, pausa `hold` ms e reinicia — loop infinito.
export default function useCountUp(target, { up = 2000, hold = 2000 } = {}) {
  const [val, setVal] = useState(0);
  const targetRef = useRef(target);
  targetRef.current = target;
  useEffect(() => {
    let raf;
    let start = null;
    let phase = 'up';
    let holdUntil = 0;
    const tick = (t) => {
      if (start === null) start = t;
      if (phase === 'up') {
        const p = Math.min((t - start) / up, 1);
        setVal(targetRef.current * (1 - Math.pow(1 - p, 3)));
        if (p >= 1) {
          phase = 'hold';
          holdUntil = t + hold;
        }
      } else if (t >= holdUntil) {
        phase = 'up';
        start = null;
        setVal(0);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [up, hold]);
  return val;
}