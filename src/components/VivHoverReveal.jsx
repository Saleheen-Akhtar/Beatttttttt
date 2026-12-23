import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Exact ViV MGMT cursor-following .hover-reveal preview card.
 * Opposing vertical clip-wipe: inner moves -100% -> 0%, image moves +100% -> 0%.
 */
const VivHoverReveal = ({ image, visible, x, y, bgColor = '#e8e8e8' }) => {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    const img = imgRef.current;
    if (!outer || !inner || !img) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    gsap.killTweensOf([inner, img, outer]);

    if (visible && image) {
      if (prefersReduced) {
        gsap.set(outer, { opacity: 1 });
        gsap.set([inner, img], { yPercent: 0 });
        return;
      }
      gsap.set(outer, { opacity: 1 });
      gsap.fromTo(
        inner,
        { yPercent: -100 },
        { yPercent: 0, duration: 0.42, ease: 'power4.out' }
      );
      gsap.fromTo(
        img,
        { yPercent: 100 },
        { yPercent: 0, duration: 0.42, ease: 'power4.out' }
      );
    } else {
      if (prefersReduced) {
        gsap.set(outer, { opacity: 0 });
        return;
      }
      gsap.to(inner, {
        yPercent: 100,
        duration: 0.28,
        ease: 'power2.in',
        onComplete: () => gsap.set(outer, { opacity: 0 }),
      });
      gsap.to(img, {
        yPercent: -100,
        duration: 0.28,
        ease: 'power2.in',
      });
    }
  }, [visible, image]);

  return (
    <div
      ref={outerRef}
      aria-hidden="true"
      className="viv-hover-reveal hidden lg:block"
      style={{
        opacity: 0,
        transform: `translate3d(${Math.round(x + 20)}px, ${Math.round(y + 20)}px, 0)`,
      }}
    >
      <div
        ref={innerRef}
        className="viv-hover-reveal__inner"
        style={{ backgroundColor: bgColor }}
      >
        <div
          ref={imgRef}
          className="viv-hover-reveal__img"
          style={image ? { backgroundImage: `url("${image}")` } : undefined}
        />
      </div>
    </div>
  );
};

export default VivHoverReveal;
