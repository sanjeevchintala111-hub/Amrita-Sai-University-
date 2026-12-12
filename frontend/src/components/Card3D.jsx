import { useRef, useState } from 'react';
import { useCms } from '../utils/CmsContext';

/**
 * Tactile architectural 3D perspective wrapper.
 * Tracks pointer tilt smoothly in 3D space while staying rock-steady in Admin Edit mode.
 */
export default function Card3D({
  children,
  className = '',
  maxTilt = 6,
  lift = 6,
  glare = true,
  onClick,
}) {
  const { isAdminEdit } = useCms();
  const ref = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e) => {
    if (isAdminEdit) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 2 * maxTilt;
    const rx = -(py - 0.5) * 2 * maxTilt;
    setTilt({
      rx: Number(rx.toFixed(2)),
      ry: Number(ry.toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  const style = isAdminEdit
    ? undefined
    : {
        transform: tilt.active
          ? `perspective(1100px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-${lift}px) translateZ(10px)`
          : 'perspective(1100px) rotateX(0deg) rotateY(0deg) translateY(0px) translateZ(0px)',
        transformStyle: 'preserve-3d',
      };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={style}
      className={`card-3d relative transition-[transform,box-shadow] duration-250 ease-out will-change-transform motion-reduce:!transform-none ${className}`}
    >
      {glare && !isAdminEdit && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1] transition-opacity duration-250"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), rgba(217,119,6,0.06) 40%, transparent 72%)`,
          }}
        />
      )}
      {children}
    </div>
  );
}
