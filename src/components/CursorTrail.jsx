import { useEffect } from 'react';

export default function CursorTrail() {
  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const LEN = 8;
    const trail = [];

    for (let i = 0; i < LEN; i++) {
      const dot = document.createElement('div');
      dot.style.cssText = `
        position: fixed;
        width: 4px; height: 4px;
        background: rgba(245,200,66,${0.6 - i * 0.07});
        pointer-events: none;
        z-index: 9999;
        transition: opacity 0.3s;
        image-rendering: pixelated;
      `;
      document.body.appendChild(dot);
      trail.push({ el: dot, x: 0, y: 0 });
    }

    let mx = 0, my = 0;
    const onMove = (e) => { mx = e.clientX; my = e.clientY; };
    document.addEventListener('mousemove', onMove);

    let rafId;

    function loop() {
      let px = mx, py = my;
      trail.forEach(t => {
        t.x += (px - t.x) * 0.45;
        t.y += (py - t.y) * 0.45;
        const sx = Math.round(t.x / 4) * 4;
        const sy = Math.round(t.y / 4) * 4;
        t.el.style.transform = `translate(${sx}px, ${sy}px)`;
        px = t.x; py = t.y;
      });
      rafId = requestAnimationFrame(loop);
    }

    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMove);
      trail.forEach(t => t.el.remove());
    };
  }, []);

  return null;
}
