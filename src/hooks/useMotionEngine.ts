import { useEffect, useRef, useState, useCallback } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';

/**
 * Tracks page scroll progress (0..1) and active section ID using rAF throttling.
 */
export function useScrollTelemetry(sectionIds: string[]) {
  const [progress, setProgress] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '');

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      setProgress(ratio);
      setIsScrolled(scrollTop > 28);

      // Determine active section in viewport
      const anchorY = scrollTop + window.innerHeight * 0.34;
      let current = sectionIds[0] || '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= anchorY) {
          current = id;
        }
      }
      setActiveSection(current);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [sectionIds]);

  return { progress, isScrolled, activeSection };
}

/**
 * IntersectionObserver reveal hook for staggered GPU-composited entrance animations.
 */
export function useRevealOnScroll<T extends HTMLElement = HTMLDivElement>(threshold = 0.14) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, visible };
}

/**
 * Smooth spring-interpolated magnetic pull for CTA buttons using rAF.
 */
export function useMagnetic<T extends HTMLElement = HTMLButtonElement>(strength = 0.22) {
  const ref = useRef<T | null>(null);
  const stateRef = useRef({
    targetX: 0,
    targetY: 0,
    currentX: 0,
    currentY: 0,
    rafId: 0,
    active: false,
  });

  const animate = useCallback(() => {
    const st = stateRef.current;
    const node = ref.current;
    if (!node) {
      st.rafId = 0;
      return;
    }

    st.currentX += (st.targetX - st.currentX) * 0.18;
    st.currentY += (st.targetY - st.currentY) * 0.18;

    node.style.transform = `translate3d(${st.currentX.toFixed(2)}px, ${st.currentY.toFixed(2)}px, 0)`;

    const settled =
      Math.abs(st.targetX - st.currentX) < 0.08 && Math.abs(st.targetY - st.currentY) < 0.08;

    if (!settled || st.active) {
      st.rafId = window.requestAnimationFrame(animate);
    } else {
      node.style.transform = 'translate3d(0px, 0px, 0px)';
      st.rafId = 0;
    }
  }, []);

  const handleMouseMove = useCallback(
    (e: ReactMouseEvent<T>) => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const node = ref.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const relX = e.clientX - (rect.left + rect.width / 2);
      const relY = e.clientY - (rect.top + rect.height / 2);

      const st = stateRef.current;
      st.targetX = Math.max(-14, Math.min(14, relX * strength));
      st.targetY = Math.max(-10, Math.min(10, relY * strength));
      st.active = true;

      if (!st.rafId) {
        st.rafId = window.requestAnimationFrame(animate);
      }
    },
    [animate, strength]
  );

  const handleMouseLeave = useCallback(() => {
    const st = stateRef.current;
    st.targetX = 0;
    st.targetY = 0;
    st.active = false;
    if (!st.rafId) {
      st.rafId = window.requestAnimationFrame(animate);
    }
  }, [animate]);

  useEffect(() => {
    const st = stateRef.current;
    return () => {
      if (st.rafId) window.cancelAnimationFrame(st.rafId);
    };
  }, []);

  return {
    ref,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
  };
}

/**
 * Pointer-tracked radial champagne spotlight + subtle GPU 3D micro-tilt for cards.
 */
export function useSpotlightTilt<T extends HTMLElement = HTMLDivElement>(maxTilt = 2.4) {
  const ref = useRef<T | null>(null);

  const onMouseMove = useCallback(
    (e: ReactMouseEvent<T>) => {
      const node = ref.current;
      if (!node) return;

      const rect = node.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      node.style.setProperty('--mouse-x', `${x}px`);
      node.style.setProperty('--mouse-y', `${y}px`);

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const normX = (x / rect.width - 0.5) * 2; // -1 to 1
      const normY = (y / rect.height - 0.5) * 2;
      const rotateY = normX * maxTilt;
      const rotateX = -normY * maxTilt;

      node.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translate3d(0, -2px, 0)`;
    },
    [maxTilt]
  );

  const onMouseLeave = useCallback(() => {
    const node = ref.current;
    if (!node) return;
    node.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)';
  }, []);

  return { ref, onMouseMove, onMouseLeave };
}

/**
 * Ease-out quintic numeric counter triggered on viewport visibility.
 */
export function useAnimatedCounter(target: number, isVisible: boolean, durationMs = 1150) {
  const [value, setValue] = useState(target);

  useEffect(() => {
    if (!isVisible) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      // Ease-out quintic curve
      const eased = 1 - Math.pow(1 - progress, 5);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, isVisible, durationMs]);

  return value;
}
