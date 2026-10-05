import { useEffect } from 'react';
import { ScrollTrigger } from './gsap';
import { setMood } from '../components/Atmosphere';

/**
 * Switch the atmosphere to `name` while `ref`'s element occupies the middle
 * of the viewport.
 */
export function useMood(ref, name) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      end: 'bottom 45%',
      onToggle: (self) => { if (self.isActive) setMood(name); },
    });
    return () => st.kill();
  }, [ref, name]);
}
