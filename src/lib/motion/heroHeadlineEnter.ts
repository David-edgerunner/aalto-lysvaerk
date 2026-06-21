import Splitting from 'splitting';
import { prefersReducedMotion, registerGsap } from './registerGsap';

export function heroHeadlineEnter(root: HTMLElement) {
  const splitTarget = root.querySelector<HTMLElement>('[data-splitting]');
  if (!splitTarget) return () => {};

  const results = Splitting({ target: splitTarget, by: 'words' });
  const words = results.flatMap((result) => result.words ?? []);

  words.forEach((word) => {
    const inner = document.createElement('span');
    inner.innerHTML = word.innerHTML;
    word.textContent = '';
    word.classList.add('split-word');
    word.append(inner);
  });

  const inners = words
    .map((word: HTMLElement) => word.firstElementChild)
    .filter((word): word is Element => Boolean(word));

  if (prefersReducedMotion()) {
    inners.forEach((word: Element) => {
      (word as HTMLElement).style.transform = 'translateY(0)';
    });
    return () => {};
  }

  const { gsap } = registerGsap();
  const timeline = gsap.timeline();
  timeline.fromTo(
    inners,
    { yPercent: 100, clipPath: 'inset(0 0 100% 0)' },
    {
      yPercent: 0,
      clipPath: 'inset(0 0 0% 0)',
      stagger: 0.06,
      ease: 'expo.out',
      duration: 1.1
    }
  );

  return () => timeline.kill();
}
