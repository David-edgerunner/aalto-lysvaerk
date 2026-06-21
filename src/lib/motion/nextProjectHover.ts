import { prefersReducedMotion, registerGsap } from './registerGsap';

export function nextProjectHover(root: HTMLElement) {
  const image = root.querySelector<HTMLElement>('[data-next-image]');
  const rule = root.querySelector<HTMLElement>('[data-next-rule]');
  if (!image || !rule || prefersReducedMotion()) return () => {};

  const { gsap } = registerGsap();
  const timeline = gsap.timeline({ paused: true });
  timeline.to(image, { scale: 1.02, duration: 0.4, ease: 'power2.out' }, 0);
  timeline.fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: 'power2.out' }, 0);

  const enter = () => timeline.play();
  const leave = () => timeline.reverse();

  root.addEventListener('mouseenter', enter);
  root.addEventListener('mouseleave', leave);
  root.addEventListener('focusin', enter);
  root.addEventListener('focusout', leave);

  return () => {
    root.removeEventListener('mouseenter', enter);
    root.removeEventListener('mouseleave', leave);
    root.removeEventListener('focusin', enter);
    root.removeEventListener('focusout', leave);
    timeline.kill();
  };
}
