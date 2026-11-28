import { useEffect, useRef } from 'react';

export function useCountUp(target: number, duration = 1200, decimals = 0) {
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);
  useEffect(() => {
    if (!ref.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ref.current.textContent = decimals > 0 ? target.toFixed(decimals) : String(target);
      return;
    }
    const io = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting || started.current) return;
      started.current = true;
      const start = Date.now();
      const tick = () => {
        const p = Math.min((Date.now() - start) / duration, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        ref.current!.textContent = decimals > 0 ? (target * ease).toFixed(decimals) : String(Math.round(target * ease));
        if (p < 1) requestAnimationFrame(tick);
      };
      tick();
      io.disconnect();
    }, { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [target, duration, decimals]);
  return ref;
}
