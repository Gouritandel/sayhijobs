import confetti from 'canvas-confetti';

const COLORS = ['#2ba279', '#4cbe95', '#6086fa', '#a78bfa', '#f472b6', '#fbbf24', '#7dd3fc'];

export function burstFrom(el: HTMLElement | null) {
  const origin = { x: 0.5, y: 0.7 };
  if (el) {
    const r = el.getBoundingClientRect();
    origin.x = (r.left + r.width / 2) / window.innerWidth;
    origin.y = (r.top + r.height / 2) / window.innerHeight;
  }
  confetti({
    particleCount: 90,
    spread: 75,
    startVelocity: 38,
    origin,
    colors: COLORS,
    disableForReducedMotion: true,
    zIndex: 200,
  });
  window.setTimeout(() => {
    confetti({
      particleCount: 40,
      angle: 60,
      spread: 60,
      origin: { x: Math.max(0, origin.x - 0.15), y: origin.y },
      colors: COLORS,
      disableForReducedMotion: true,
      zIndex: 200,
    });
    confetti({
      particleCount: 40,
      angle: 120,
      spread: 60,
      origin: { x: Math.min(1, origin.x + 0.15), y: origin.y },
      colors: COLORS,
      disableForReducedMotion: true,
      zIndex: 200,
    });
  }, 150);
}
