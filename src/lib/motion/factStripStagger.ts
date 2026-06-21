import { prefersReducedMotion, registerGsap } from './registerGsap';

export function factStripStagger(root: HTMLElement) {
  const fields = Array.from(root.querySelectorAll<HTMLElement>('[data-fact-field]'));
  if (!fields.length || prefersReducedMotion()) return () => {};

  const { gsap } = registerGsap();
  const tween = gsap.fromTo(
    fields,
    { clipPath: 'inset(0 0 100% 0)', y: 16 },
    {
      clipPath: 'inset(0 0 0% 0)',
      y: 0,
      duration: 0.6,
      stagger: 0.04,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: root,
        start: 'top 80%',
        once: true
      }
    }
  );

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}
