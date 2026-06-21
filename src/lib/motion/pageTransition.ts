import { prefersReducedMotion, registerGsap } from './registerGsap';
import { initSmoothScroll } from './smoothScroll';

let cleanupScroll = () => {};

export function initPageTransition() {
  cleanupScroll();
  cleanupScroll = initSmoothScroll();

  if (prefersReducedMotion()) return;

  const { gsap } = registerGsap();
  const rule = document.createElement('span');
  rule.setAttribute('aria-hidden', 'true');
  rule.style.position = 'fixed';
  rule.style.zIndex = '999';
  rule.style.inset = '0 auto auto 0';
  rule.style.width = '150vmax';
  rule.style.height = '1px';
  rule.style.background = 'var(--lumen)';
  rule.style.transformOrigin = 'left center';
  rule.style.transform = 'rotate(34deg) scaleX(0)';
  document.body.append(rule);

  gsap.to(rule, {
    scaleX: 1,
    duration: 0.5,
    ease: 'power2.inOut',
    onComplete: () => rule.remove()
  });
}
