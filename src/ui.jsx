import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export const NoiseOverlay = () => (
  <svg className="noise-overlay" xmlns="http://www.w3.org/2000/svg">
    <filter id="noiseFilter">
      <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch"/>
    </filter>
    <rect width="100%" height="100%" filter="url(#noiseFilter)"/>
  </svg>
);

export const MagneticButton = ({ children, className = '', onClick, variant = 'primary' }) => {
  const buttonRef = useRef(null);

  useEffect(() => {
    const btn = buttonRef.current;
    if (!btn) return;
    const xTo = gsap.quickTo(btn, "x", {duration: 1, ease: "elastic.out(1, 0.3)"});
    const yTo = gsap.quickTo(btn, "y", {duration: 1, ease: "elastic.out(1, 0.3)"});

    const handleMouseMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - (rect.left + rect.width / 2);
      const y = e.clientY - (rect.top + rect.height / 2);
      xTo(x * 0.3); yTo(y * 0.3);
    };
    const handleMouseLeave = () => { xTo(0); yTo(0); };
    btn.addEventListener("mousemove", handleMouseMove);
    btn.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      btn.removeEventListener("mousemove", handleMouseMove);
      btn.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  const variants = {
    primary: "bg-primary text-white border border-primary/20",
    accent: "bg-accent text-white border border-accent/20",
    outline: "border border-foreground/10 text-foreground bg-white hover:bg-foreground/5",
    dark: "bg-foreground text-white border border-foreground/20",
  };

  return (
    <button ref={buttonRef} className={`relative overflow-hidden rounded-[2rem] font-sans font-medium px-8 py-4 transition-transform hover:-translate-y-1 group inline-flex items-center justify-center gap-2 ${variants[variant]} ${className}`} onClick={onClick}>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"></div>
    </button>
  );
};
