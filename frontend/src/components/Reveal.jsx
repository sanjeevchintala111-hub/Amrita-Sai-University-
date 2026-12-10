import { useEffect, useRef, useState } from 'react';

/**
 * Scroll-triggered reveal wrapper using IntersectionObserver.
 * Variants: 'up' | 'left' | 'right' | 'zoom'
 */
const HIDDEN_VARIANTS = {
  up: 'opacity-0 translate-y-[34px]',
  left: 'opacity-0 -translate-x-[46px]',
  right: 'opacity-0 translate-x-[46px]',
  zoom: 'opacity-0 scale-95 translate-y-5',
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
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const stateClasses = visible
    ? 'opacity-100 translate-x-0 translate-y-0 scale-100'
    : HIDDEN_VARIANTS[variant] || HIDDEN_VARIANTS.up;

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-[720ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform] motion-reduce:!opacity-100 motion-reduce:!transform-none motion-reduce:!transition-none ${stateClasses} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}
