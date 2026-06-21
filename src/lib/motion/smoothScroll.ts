import Lenis from 'lenis';
import { prefersReducedMotion, registerGsap } from './registerGsap';

export function initSmoothScroll() {
  if (prefersReducedMotion()) {
    return () => {};
  }

  const { gsap, ScrollTrigger } = registerGsap();
  const lenis = new Lenis({
    lerp: 0.1,
    wheelMultiplier: 1,
    orientation: 'vertical',
    gestureOrientation: 'vertical'
  });

  lenis.on('scroll', ScrollTrigger.update);

  const tick = (time: number) => {
    lenis.raf(time * 1000);
  };

  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
  };
}
