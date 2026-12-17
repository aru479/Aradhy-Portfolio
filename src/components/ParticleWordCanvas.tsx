import React, { useEffect, useRef } from 'react';

type Props = { active: boolean; onFormed: () => void };

type Particle = {
  sx: number; sy: number; sz: number;
  tx: number; ty: number;
  delay: number;
  hue: number;
};

const WORD = 'ARADHY SINGHAL';

export default function ParticleWordCanvas({ active, onFormed }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const formedRef = useRef(false);
  const callbackRef = useRef(onFormed);
  callbackRef.current = onFormed;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let raf = 0;
    let startTime = 0;
    let lastTime = 0;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;
    let dpr = 1;

    const makeParticles = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const mask = document.createElement('canvas');
      mask.width = Math.round(width * dpr);
      mask.height = Math.round(height * dpr);
      const mctx = mask.getContext('2d', { willReadFrequently: true });
      if (!mctx) return;

      mctx.scale(dpr, dpr);
      mctx.clearRect(0, 0, width, height);
      const fontSize = Math.min(height * 1.02, width / 7.2, 154);
      mctx.font = `900 ${fontSize}px "DM Sans", Arial, sans-serif`;
      mctx.textAlign = 'center';
      mctx.textBaseline = 'middle';
      mctx.fillStyle = '#fff';
      mctx.fillText(WORD, width / 2, height / 2, width * 0.98);

      const pixels = mctx.getImageData(0, 0, mask.width, mask.height).data;
      const step = width < 600 ? 5.2 : 5.0;
      const targets: Array<[number, number]> = [];
      for (let y = 0; y < mask.height; y += Math.round(step * dpr)) {
        for (let x = 0; x < mask.width; x += Math.round(step * dpr)) {
          if (pixels[(y * mask.width + x) * 4 + 3] > 120) {
            targets.push([x / dpr, y / dpr]);
          }
        }
      }

      const count = Math.min(targets.length, width < 600 ? 1700 : 2200);
      particles = new Array(count);
      for (let i = 0; i < count; i++) {
        const target = targets[Math.floor(i * targets.length / count)];
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.max(width, height) * (0.3 + Math.random() * 0.55);
        particles[i] = {
          sx: width / 2 + Math.cos(angle) * radius + (Math.random() - 0.5) * width * 0.28,
          sy: height / 2 + Math.sin(angle) * radius * 0.48 + (Math.random() - 0.5) * height * 0.25,
          sz: Math.random(),
          tx: target[0],
          ty: target[1],
          delay: Math.random() * 0.16,
          hue: Math.random()
        };
      }
    };

    const resizeObserver = new ResizeObserver(() => makeParticles());
    resizeObserver.observe(canvas);
    makeParticles();

    const draw = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = (now - startTime) / 1000;
      const duration = 3.7;
      const p = active ? Math.max(0, Math.min(1, (elapsed - 0.4) / duration)) : 1;
      const easedBase = p * p * (3 - 2 * p);

      context.clearRect(0, 0, width, height);
      context.globalCompositeOperation = 'lighter';
      for (const particle of particles) {
        const local = Math.max(0, Math.min(1, (p - particle.delay) / (1 - particle.delay)));
        const eased = local * local * (3 - 2 * local);
        const scatter = (1 - eased) ** 2;
        const x = particle.sx + (particle.tx - particle.sx) * eased + Math.sin(elapsed * 1.4 + particle.sz * 19) * 18 * scatter;
        const y = particle.sy + (particle.ty - particle.sy) * eased + Math.cos(elapsed * 1.2 + particle.sz * 15) * 12 * scatter;
        const pulse = 0.65 + 0.35 * Math.sin(elapsed * 3 + particle.sz * 20);
        const alpha = Math.min(1, 0.45 + eased * 0.55) * pulse;
        const color = particle.hue > 0.97 ? '190,226,112' : particle.hue > 0.78 ? '132,213,255' : '222,233,255';
        const radius = (0.8 + eased * 0.45) * (width < 600 ? 1.0 : 1.05);
        context.fillStyle = `rgba(${color},${alpha})`;
        context.shadowBlur = eased > 0.65 ? 4 : 1.5;
        context.shadowColor = particle.hue > 0.97 ? 'rgba(190,226,112,.5)' : 'rgba(98,139,255,.8)';
        context.beginPath();
        context.arc(x, y, radius, 0, Math.PI * 2);
        context.fill();
      }
      context.shadowBlur = 0;
      context.globalCompositeOperation = 'source-over';

      if (p >= 1 && !formedRef.current) {
        formedRef.current = true;
        callbackRef.current();
      }
      lastTime = now;
      raf = requestAnimationFrame(draw);
    };

    formedRef.current = false;
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
    };
  }, [active]);

  return <canvas ref={canvasRef} className="particle-word-canvas" aria-hidden="true" />;
}
