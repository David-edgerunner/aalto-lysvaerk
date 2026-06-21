import { prefersReducedMotion, registerGsap } from './registerGsap';

export function pinnedWorkIndex(root: HTMLElement) {
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-work-panel]'));
  const counter = root.querySelector<HTMLElement>('[data-work-counter]');

  if (!items.length || !counter || prefersReducedMotion()) {
    items.forEach((item) => {
      item.style.opacity = '1';
      item.style.position = 'relative';
    });
    return () => {};
  }

  const { gsap, ScrollTrigger } = registerGsap();
  root.classList.add('is-pinned');
  gsap.set(items, { autoAlpha: 0, y: 32 });
  gsap.set(items[0], { autoAlpha: 1, y: 0 });

  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: root,
      start: 'top top',
      end: '+=500%',
      pin: true,
      scrub: 0.8
    }
  });

  items.forEach((item, index) => {
    const numeric = { value: index === 0 ? 0 : index };
    timeline.to(
      numeric,
      {
        value: index + 1,
        duration: 0.2,
        ease: 'none',
        onUpdate: () => {
          counter.textContent = String(Math.round(numeric.value)).padStart(2, '0');
        }
      },
      index
    );
    timeline.to(item, { autoAlpha: 1, y: 0, duration: 0.28, ease: 'power2.out' }, index);
    if (index > 0) {
      timeline.to(items[index - 1], { autoAlpha: 0, y: -28, duration: 0.22, ease: 'power2.out' }, index);
    }
  });

  return () => {
    root.classList.remove('is-pinned');
    timeline.scrollTrigger?.kill();
    timeline.kill();
    ScrollTrigger.refresh();
  };
}
