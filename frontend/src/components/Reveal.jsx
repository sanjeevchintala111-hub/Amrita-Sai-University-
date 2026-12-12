import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered 3D perspective reveal wrapper using IntersectionObserver.
 * Variants: 'up' | 'left' | 'right' | 'zoom'
 */
const HIDDEN_VARIANTS = {
  up: {
    opacity: 0,
    transform: 'perspective(1100px) translate3d(0, 32px, -34px) rotateX(8deg)',
  },
  left: {
    opacity: 0,
    transform: 'perspective(1100px) translate3d(-40px, 8px, -28px) rotateY(8deg)',
  },
  right: {
    opacity: 0,
    transform: 'perspective(1100px) translate3d(40px, 8px, -28px) rotateY(-8deg)',
  },
  zoom: {
    opacity: 0,
    transform: 'perspective(1100px) translate3d(0, 18px, -55px) scale(0.95) rotateX(5deg)',
  },
};

export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const hiddenStyle = HIDDEN_VARIANTS[variant] || HIDDEN_VARIANTS.up;
  const activeStyle = visible
    ? {
        opacity: 1,
        transform: 'perspective(1100px) translate3d(0, 0, 0) scale(1) rotateX(0deg) rotateY(0deg)',
      }
    : hiddenStyle;

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-[780ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] motion-reduce:!opacity-100 motion-reduce:!transform-none motion-reduce:!transition-none ${className}`}
      style={{
        ...activeStyle,
        transitionDelay: `${delay}ms`,
        transformStyle: 'preserve-3d',
      }}
    >
      {children}
    </div>
  );
}
