import { useEffect, useRef, useState } from 'react';

export function useMorphScroll(stepCount: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    function onScroll() {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollY = window.scrollY;
      const docTop = rect.top + scrollY;

      // Guarantee step 0 at top of page when section is already partially in view,
      // and spread all steps across a comfortable in-viewport scroll window.
      const startY = Math.max(0, docTop - vh * 0.72);
      const endY = Math.max(startY + 380, docTop + rect.height * 0.65 - vh * 0.15);
      const span = endY - startY;

      const raw = span > 0 ? (scrollY - startY) / span : 0;
      const progress = Math.min(Math.max(raw, 0), 0.999);
      setStep(Math.floor(progress * stepCount));
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [stepCount]);

  return { ref, step, setStep };
}
