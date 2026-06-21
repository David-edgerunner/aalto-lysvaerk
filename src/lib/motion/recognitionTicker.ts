import { prefersReducedMotion, registerGsap } from './registerGsap';

export function recognitionTicker(root: HTMLElement) {
  const track = root.querySelector<HTMLElement>('[data-ticker-track]');
  if (!track || prefersReducedMotion()) return () => {};

  const { gsap, ScrollTrigger } = registerGsap();
  const width = track.scrollWidth / 2;
  const seconds = Math.max(width / 8, 24);

  const tween = gsap.to(track, {
    x: -width,
    duration: seconds,
    repeat: -1,
    ease: 'none',
    paused: true,
    modifiers: {
      x: gsap.utils.unitize((x) => Number.parseFloat(x) % width)
    }
  });

  const trigger = ScrollTrigger.create({
    trigger: root,
    start: 'top bottom',
    onEnter: () => tween.play(),
    onLeaveBack: () => tween.pause()
  });

  return () => {
    trigger.kill();
    tween.kill();
  };
}
