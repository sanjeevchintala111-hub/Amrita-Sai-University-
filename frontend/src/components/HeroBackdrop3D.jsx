import { useEffect, useRef } from 'react';

/**
 * Subtle 3D architectural meridian & knowledge lattice overlay for Hero & PageHero stages.
 * Uses delicate institutional gold & slate perspective lines — never neon or intrusive.
 */
export default function HeroBackdrop3D({ className = '' }) {
  const canvasRef = useRef(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const handleMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointerRef.current.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerRef.current.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };

    window.addEventListener('pointermove', handleMove, { passive: true });

    let rafId = 0;
    let t = 0;

    // 3D geodesic vertices on a subtle architectural sphere
    const nodes = [];
    const latSteps = 6;
    const lonSteps = 12;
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

    const draw = () => {
      t += 0.004;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(240, Math.round(rect.width));
      const h = Math.max(200, Math.round(rect.height));

      if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const yaw = t + pointerRef.current.x * 0.28;
      const pitch = 0.25 + pointerRef.current.y * 0.16;
      const cy = Math.cos(yaw);
      const sy = Math.sin(yaw);
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);

      const radius = Math.min(w, h) * 0.36;
      const centerX = w * 0.78;
      const centerY = h * 0.48;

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

      // Connect nearby 3D architectural lattice vertices
      for (let i = 0; i < projected.length; i += 1) {
        for (let j = i + 1; j < projected.length; j += 1) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dz = nodes[i].z - nodes[j].z;
          const dist2 = dx * dx + dy * dy + dz * dz;
          if (dist2 < 0.42) {
            const alpha = Math.max(0.05, 0.22 - (projected[i].z + 1) * 0.06);
            ctx.beginPath();
            ctx.moveTo(projected[i].px, projected[i].py);
            ctx.lineTo(projected[j].px, projected[j].py);
            ctx.strokeStyle = `rgba(255, 255, 255, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      projected.forEach((p) => {
        const alpha = p.z < 0 ? 0.52 : 0.18;
        ctx.beginPath();
        ctx.arc(p.px, p.py, p.z < 0 ? 2 : 1.3, 0, Math.PI * 2);
        ctx.fillStyle = p.z < -0.35 ? `rgba(217, 119, 6, ${alpha + 0.25})` : `rgba(255, 255, 255, ${alpha})`;
        ctx.fill();
      });

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full z-[4] opacity-75 ${className}`}
    />
  );
}
