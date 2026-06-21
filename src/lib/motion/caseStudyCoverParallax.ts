import { prefersReducedMotion, registerGsap } from './registerGsap';

export function caseStudyCoverParallax(root: HTMLElement) {
  const image = root.querySelector<HTMLElement>('[data-cover-image]');
  if (!image || prefersReducedMotion()) return () => {};

  const { gsap } = registerGsap();
  const tween = gsap.fromTo(
    image,
    { scale: 1 },
    {
      scale: 1.08,
      ease: 'none',
      scrollTrigger: {
        trigger: root,
        start: 'top top',
        end: '+=100%',
        scrub: 1
      }
    }
  );

  return () => {
    tween.scrollTrigger?.kill();
    tween.kill();
  };
}
