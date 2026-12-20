import { useEffect, useRef } from 'react';

export default function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0;
    let h = 0;
    let rafId = 0;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5 };
    const stars = [];
    const nodes = [];

    function init() {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
      stars.length = 0;
      nodes.length = 0;
      const starCount = Math.min(95, Math.floor((w * h) / 14000));
      for (let i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          z: 0.3 + Math.random() * 1.4,
          size: Math.random() > 0.8 ? 2 : 1,
          gold: Math.random() > 0.86,
        });
      }
      const nodeCount = Math.min(34, Math.floor(w / 46));
      for (let i = 0; i < nodeCount; i++) {
        nodes.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
        });
      }
    }

    function onMove(e) {
      mouse.tx = e.clientX / Math.max(1, w);
      mouse.ty = e.clientY / Math.max(1, h);
    }

    function draw() {
      ctx.clearRect(0, 0, w, h);
      const grad = ctx.createRadialGradient(
        w * (0.3 + mouse.x * 0.15),
        h * (0.25 + mouse.y * 0.15),
        20,
        w * 0.5,
        h * 0.5,
        Math.max(w, h) * 0.8
      );
      grad.addColorStop(0, '#0b1e48');
      grad.addColorStop(0.55, '#050d22');
      grad.addColorStop(1, '#020612');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      const ox = (mouse.x - 0.5) * -18;
      const oy = (mouse.y - 0.5) * -18;

      ctx.fillStyle = 'rgba(60, 200, 255, 0.08)';
      const step = 36;
      for (let x = ((ox % step) + step) % step; x < w; x += step) {
        for (let y = ((oy % step) + step) % step; y < h; y += step) {
          ctx.fillRect(x, y, 1, 1);
        }
      }

      for (const s of stars) {
        const sx = (s.x + (mouse.x - 0.5) * -42 * s.z + w) % w;
        const sy = (s.y + (mouse.y - 0.5) * -42 * s.z + h) % h;
        ctx.fillStyle = s.gold ? 'rgba(231, 197, 109, 0.58)' : 'rgba(110, 210, 255, 0.42)';
        ctx.fillRect(Math.round(sx), Math.round(sy), s.size, s.size);
      }

      const mx = mouse.x * w;
      const my = mouse.y * h;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!prefersReduced) {
          a.x = (a.x + a.vx + w) % w;
          a.y = (a.y + a.vy + h) % h;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 19000) {
            const alpha = (1 - d2 / 19000) * 0.16;
            ctx.strokeStyle = `rgba(60, 200, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const md2 = (a.x - mx) ** 2 + (a.y - my) ** 2;
        if (md2 < 26000) {
          ctx.strokeStyle = 'rgba(231, 197, 109, 0.24)';
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mx, my);
          ctx.stroke();
        }
        ctx.fillStyle = md2 < 26000 ? '#e7c56d' : 'rgba(60, 200, 255, 0.5)';
        ctx.fillRect(Math.round(a.x) - 1, Math.round(a.y) - 1, 2, 2);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    }

    init();
    draw();
    window.addEventListener('resize', init);
    window.addEventListener('mousemove', onMove);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', init);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas id="bgCanvas" ref={canvasRef} aria-hidden="true" />;
}
