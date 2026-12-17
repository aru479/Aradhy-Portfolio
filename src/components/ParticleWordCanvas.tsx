import React, { useEffect, useRef } from 'react';

type Props = { active: boolean; onFormed: () => void };

type Particle = {
  sx: number; sy: number; seed: number;
  tx: number; ty: number;
  delay: number;
  color: string;
  radius: number;
};

const WORD = 'ARADHY SINGHAL';

export default function ParticleWordCanvas({ active, onFormed }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const formedRef = useRef(false);
  const callbackRef = useRef(onFormed);
  callbackRef.current = onFormed;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true, desynchronized: true });
    if (!canvas || !context) return;

    let raf = 0;
    let startTime = 0;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let disposed = false;
    let formed = false;
    let lastPaint = 0;
    let isVisible = true;
    let drawCompleted = false;
    let lowMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frameInterval = 1000 / 50;

    const makeParticles = () => {
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      const deviceDpr = window.devicePixelRatio || 1;
      // The particle surface is decorative; cap its backing resolution to avoid excess raster work.
      dpr = Math.min(deviceDpr, width < 700 ? 1.25 : 1.35);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mask = document.createElement('canvas');
      mask.width = Math.round(width * dpr);
      mask.height = Math.round(height * dpr);
      const mctx = mask.getContext('2d', { willReadFrequently: true });
      if (!mctx) return;

      mctx.scale(dpr, dpr);
      const fontSize = Math.min(height * 1.02, width / 7.2, 154);
      mctx.font = `900 ${fontSize}px "DM Sans", Arial, sans-serif`;
      mctx.textAlign = 'center';
      mctx.textBaseline = 'middle';
      mctx.fillStyle = '#fff';
      mctx.fillText(WORD, width / 2, height / 2, width * 0.98);

      const pixels = mctx.getImageData(0, 0, mask.width, mask.height).data;
      const step = width < 600 ? 6.2 : 6.0;
      const targets: Array<[number, number]> = [];
      const stride = Math.max(1, Math.round(step * dpr));
      for (let y = 0; y < mask.height; y += stride) {
        for (let x = 0; x < mask.width; x += stride) {
          if (pixels[(y * mask.width + x) * 4 + 3] > 120) {
            targets.push([x / dpr, y / dpr]);
          }
        }
      }

      const maxParticles = width < 600 ? 1000 : 1450;
      const count = Math.min(targets.length, maxParticles);
      particles = new Array(count);
      for (let i = 0; i < count; i++) {
        const target = targets[Math.floor(i * targets.length / count)];
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.max(width, height) * (0.3 + Math.random() * 0.55);
        const hue = Math.random();
        particles[i] = {
          sx: width / 2 + Math.cos(angle) * radius + (Math.random() - 0.5) * width * 0.28,
          sy: height / 2 + Math.sin(angle) * radius * 0.48 + (Math.random() - 0.5) * height * 0.25,
          seed: Math.random() * Math.PI * 2,
          tx: target[0],
          ty: target[1],
          delay: Math.random() * 0.16,
          color: hue > 0.97 ? '190,226,112' : hue > 0.78 ? '132,213,255' : '222,233,255',
          radius: (0.78 + Math.random() * 0.34) * (width < 600 ? 1 : 1.05)
        };
      }
      formed = false;
      drawCompleted = false;
      lastPaint = 0;
      startTime = 0;
    };

    const resizeObserver = new ResizeObserver(makeParticles);
    resizeObserver.observe(canvas);
    makeParticles();

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !disposed && !raf) raf = requestAnimationFrame(draw);
      if (!isVisible && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    visibilityObserver.observe(canvas);

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotionChange = () => { lowMotion = motionQuery.matches; };
    motionQuery.addEventListener?.('change', onMotionChange);

    const draw = (now: number) => {
      raf = 0;
      if (disposed || !isVisible || drawCompleted) return;
      if (lastPaint && now - lastPaint < (formed ? 1000 / 24 : frameInterval)) {
        raf = requestAnimationFrame(draw);
        return;
      }
      lastPaint = now;
      if (!startTime) startTime = now;
      const elapsed = (now - startTime) / 1000;
      const duration = 3.7;
      const p = !active || lowMotion ? 1 : Math.max(0, Math.min(1, (elapsed - 0.4) / duration));

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';
      context.shadowBlur = 0;
      for (const particle of particles) {
        const local = Math.max(0, Math.min(1, (p - particle.delay) / (1 - particle.delay)));
        const eased = local * local * (3 - 2 * local);
        const scatter = (1 - eased) * (1 - eased);
        const drift = scatter * 1.0;
        const x = particle.sx + (particle.tx - particle.sx) * eased + Math.sin(elapsed * 1.4 + particle.seed) * 14 * drift;
        const y = particle.sy + (particle.ty - particle.sy) * eased + Math.cos(elapsed * 1.2 + particle.seed * 0.83) * 9 * drift;
        const pulse = 0.82 + 0.18 * Math.sin(elapsed * 2 + particle.seed);
        const alpha = (0.48 + eased * 0.52) * pulse;
        context.fillStyle = `rgba(${particle.color},${alpha})`;
        context.beginPath();
        context.arc(x, y, particle.radius, 0, Math.PI * 2);
        context.fill();
      }
      context.globalCompositeOperation = 'source-over';

      if (p >= 1 && !formedRef.current) {
        formedRef.current = true;
        formed = true;
        callbackRef.current();
        // The particle word has resolved; the crisp title takes over from here.
        drawCompleted = true;
        return;
      }
      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      motionQuery.removeEventListener?.('change', onMotionChange);
    };
  }, [active]);

  return <canvas ref={canvasRef} className="particle-word-canvas" aria-hidden="true" />;
}
