import React, { useEffect, useRef } from 'react';

const STAR_COUNT = 120;
const SPEED = 0.0014;
const MAX_DEPTH = 1;

function createStar() {
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.pow(Math.random(), 0.7) * 0.9;
  const isBlue = Math.random() < 0.42;
  return {
    x: Math.cos(angle) * radius,
    y: Math.sin(angle) * radius,
    z: Math.random() * MAX_DEPTH + 0.05,
    prevZ: 0,
    color: isBlue ? '125, 211, 252' : '241, 245, 249',
  };
}

function createShootingStar(width, height) {
  const fromLeft = Math.random() < 0.5;
  const angle = fromLeft ? Math.PI * (0.14 + Math.random() * 0.14) : Math.PI * (0.72 + Math.random() * 0.14);
  const speed = 7 + Math.random() * 3.5;
  return {
    x: fromLeft ? Math.random() * width * 0.45 : width * (0.55 + Math.random() * 0.45),
    y: Math.random() * height * 0.35,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    length: 90 + Math.random() * 55,
    life: 0,
    maxLife: 48 + Math.random() * 18,
  };
}

export default function StarfieldBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let rafId = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const stars = Array.from({ length: STAR_COUNT }, () => {
      const s = createStar();
      s.prevZ = s.z;
      return s;
    });

    // Rare single shooting star (one every ~4.5–8.5 seconds)
    let meteor = null;
    let nextMeteorAt = performance.now() + 2600 + Math.random() * 2500;

    const resetStar = (s) => {
      const next = createStar();
      s.x = next.x;
      s.y = next.y;
      s.z = MAX_DEPTH;
      s.prevZ = MAX_DEPTH;
      s.color = next.color;
    };

    const drawMeteor = (now) => {
      if (!meteor && now >= nextMeteorAt) {
        meteor = createShootingStar(width, height);
      }
      if (!meteor) return;

      meteor.x += meteor.vx;
      meteor.y += meteor.vy;
      meteor.life += 1;

      const progress = meteor.life / meteor.maxLife;
      const alpha = progress < 0.2 ? progress / 0.2 : Math.max(0, 1 - (progress - 0.2) / 0.8);

      const mag = Math.hypot(meteor.vx, meteor.vy) || 1;
      const tx = meteor.x - (meteor.vx / mag) * meteor.length;
      const ty = meteor.y - (meteor.vy / mag) * meteor.length;

      const grad = ctx.createLinearGradient(meteor.x, meteor.y, tx, ty);
      grad.addColorStop(0, `rgba(241, 245, 249, ${(alpha * 0.9).toFixed(3)})`);
      grad.addColorStop(0.28, `rgba(125, 211, 252, ${(alpha * 0.55).toFixed(3)})`);
      grad.addColorStop(1, 'rgba(56, 189, 248, 0)');

      ctx.beginPath();
      ctx.moveTo(meteor.x, meteor.y);
      ctx.lineTo(tx, ty);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.6;
      ctx.lineCap = 'round';
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(meteor.x, meteor.y, 1.5, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${(alpha * 0.95).toFixed(3)})`;
      ctx.fill();

      if (meteor.life >= meteor.maxLife) {
        meteor = null;
        nextMeteorAt = now + 4500 + Math.random() * 4000;
      }
    };

    const renderFrame = (animate, now = 0) => {
      ctx.fillStyle = '#000000';
      ctx.fillRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.max(width, height) * 0.72;

      for (let i = 0; i < stars.length; i += 1) {
        const s = stars[i];
        if (animate) {
          s.prevZ = s.z;
          s.z -= SPEED * (1.35 - s.z * 0.55);
          if (s.z <= 0.02) resetStar(s);
        }

        const sx = cx + (s.x / s.z) * scale;
        const sy = cy + (s.y / s.z) * scale;
        if (sx < -20 || sx > width + 20 || sy < -20 || sy > height + 20) {
          if (animate) resetStar(s);
          continue;
        }

        const depthRatio = Math.max(0, Math.min(1, 1 - s.z / MAX_DEPTH));
        const alpha = 0.14 + depthRatio * 0.72;
        const radius = 0.6 + depthRatio * 1.65;

        if (animate) {
          const px = cx + (s.x / s.prevZ) * scale;
          const py = cy + (s.y / s.prevZ) * scale;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx, sy);
          ctx.strokeStyle = `rgba(${s.color}, ${(alpha * 0.48).toFixed(3)})`;
          ctx.lineWidth = radius * 0.9;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(sx, sy, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      if (animate) {
        drawMeteor(now);
      }
    };

    resize();
    window.addEventListener('resize', resize);

    if (prefersReducedMotion) {
      renderFrame(false);
    } else {
      const loop = (now) => {
        renderFrame(true, now);
        rafId = window.requestAnimationFrame(loop);
      };
      rafId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-0"
      aria-hidden="true"
    />
  );
}
