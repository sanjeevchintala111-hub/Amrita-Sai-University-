import { useEffect, useRef } from 'react';

/**
 * Steady, larger 3D geodesic university globe with "NAAC" centered inside,
 * using smooth continuous depth shading so nothing blinks or flickers.
 */
export default function HeaderGlobe3D({ onClick }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const mqMobile = window.matchMedia('(max-width: 900px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let isVisible = true;

    const size = 64;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;

    const handleMove = (e) => {
      if (mqMobile.matches) return;
      pointerRef.current.x = Math.max(-0.4, Math.min(0.4, (e.clientX / window.innerWidth - 0.5) * 0.5));
      pointerRef.current.y = Math.max(-0.3, Math.min(0.3, (e.clientY / window.innerHeight - 0.5) * 0.4));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });

    let rafId = 0;
    let t = 0;
    let lastFrameTime = 0;

    const nodes = [];
    const latSteps = 6;
    const lonSteps = 10;
    for (let i = 1; i < latSteps; i += 1) {
      const phi = (Math.PI * i) / latSteps;
      for (let j = 0; j < lonSteps; j += 1) {
        const theta = (Math.PI * 2 * j) / lonSteps;
        nodes.push({
          x: Math.sin(phi) * Math.cos(theta),
          y: Math.cos(phi),
          z: Math.sin(phi) * Math.sin(theta),
        });
      }
    }

    const draw = (now = 0) => {
      if (mqMobile.matches || !isVisible || document.hidden) {
        rafId = 0;
        return;
      }
      if (now - lastFrameTime < 32 && lastFrameTime !== 0) {
        rafId = window.requestAnimationFrame(draw);
        return;
      }
      lastFrameTime = now;
      if (!mqReduced.matches) {
        t += 0.016;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);

      const yaw = t + pointerRef.current.x;
      const pitch = 0.24 + pointerRef.current.y;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);

      const radius = 27;
      const centerX = size / 2;
      const centerY = size / 2;

      // Soft steady globe fill + crisp outer ring (#EEEEEE + Black/Red)
      const sphereGrad = ctx.createRadialGradient(centerX - 7, centerY - 7, 3, centerX, centerY, radius);
      sphereGrad.addColorStop(0, '#ffffff');
      sphereGrad.addColorStop(1, '#eeeeee');
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.35)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      const projected = nodes.map((n) => {
        const x1 = n.x * cy - n.z * sy;
        const z1 = n.x * sy + n.z * cy;
        const y2 = n.y * cp - z1 * sp;
        const z2 = n.y * sp + z1 * cp;
        const scale = 3.2 / (3.2 + z2);
        return {
          px: centerX + x1 * radius * scale,
          py: centerY + y2 * radius * scale,
          z: z2,
        };
      });

      // Smooth continuous edge shading (no abrupt threshold jumps / no blinking)
      for (let i = 0; i < projected.length; i += 1) {
        for (let j = i + 1; j < projected.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dz = nodes[i].z - nodes[j].z;
          const dist2 = dx * dx + dy * dy + dz * dz;
          if (dist2 < 0.48) {
            const avgZ = (projected[i].z + projected[j].z) * 0.5;
            const depthNorm = Math.max(0, Math.min(1, (1 - avgZ) * 0.5));
            const alpha = 0.14 + depthNorm * 0.32;
            ctx.beginPath();
            ctx.moveTo(projected[i].px, projected[i].py);
            ctx.lineTo(projected[j].px, projected[j].py);
            ctx.strokeStyle = `rgba(204, 0, 0, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }

      // Smooth continuous node shading (no blinking)
      projected.forEach((p) => {
        const depthNorm = Math.max(0, Math.min(1, (1 - p.z) * 0.5));
        const nodeRadius = 0.9 + depthNorm * 0.8;
        const alpha = 0.24 + depthNorm * 0.65;
        ctx.beginPath();
        ctx.arc(p.px, p.py, nodeRadius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(223, 101, 0, ${alpha.toFixed(3)})`;
        ctx.fill();
      });

      if (!mqReduced.matches) {
        rafId = window.requestAnimationFrame(draw);
      }
    };

    const startLoop = () => {
      if (rafId || mqMobile.matches || !isVisible || document.hidden) return;
      rafId = window.requestAnimationFrame(draw);
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) startLoop();
            },
            { threshold: 0.01 }
          )
        : null;
    observer?.observe(canvas);

    const onVisibility = () => {
      if (!document.hidden) startLoop();
    };
    const onResize = () => {
      if (!mqMobile.matches) startLoop();
    };
    document.addEventListener('visibilitychange', onVisibility);
    mqMobile.addEventListener?.('change', onResize);

    if (!mqMobile.matches) {
      draw(0);
    }

    return () => {
      window.removeEventListener('pointermove', handleMove);
      document.removeEventListener('visibilitychange', onVisibility);
      mqMobile.removeEventListener?.('change', onResize);
      observer?.disconnect();
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="NAAC Accreditation"
      title="NAAC Accreditation"
      className="max-[900px]:hidden relative inline-flex items-center justify-center bg-transparent border-0 p-0 shrink-0 transition-transform duration-200 hover:scale-105"
      style={{ width: '64px', height: '64px' }}
    >
      <canvas
        ref={canvasRef}
        style={{ width: '64px', height: '64px' }}
        className="block"
      />
      <span
        className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif text-[12px] font-black tracking-[0.08em] text-black"
        style={{ textShadow: '0 0 6px rgba(255,255,255,0.95), 0 0 2px #ffffff' }}
      >
        NAAC
      </span>
    </button>
  );
}
