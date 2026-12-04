'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './SnowEffect.module.css';

const SNOWFLAKE_COUNT = 50;
const SPRITE_SIZE = 48;

export default function SnowEffect() {
  const canvasRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (new Date().getMonth() !== 11) return;

    const darkMode = window.matchMedia('(prefers-color-scheme: dark)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktop = window.matchMedia('(min-width: 769px)');
    const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(navigator.userAgent);
    const updateEnabled = () => {
      setEnabled(!isMobile && desktop.matches && darkMode.matches && !reducedMotion.matches);
    };
    const queries = [darkMode, reducedMotion, desktop];

    updateEnabled();
    queries.forEach((query) => query.addEventListener('change', updateEnabled));
    return () => {
      queries.forEach((query) => query.removeEventListener('change', updateEnabled));
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;

    // Rasterize the blurred glyph once; animation frames only copy this sprite.
    const sprite = document.createElement('canvas');
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    sprite.width = sprite.height = SPRITE_SIZE * pixelRatio;
    const spriteContext = sprite.getContext('2d');
    if (!spriteContext) return;
    spriteContext.scale(pixelRatio, pixelRatio);
    spriteContext.font = '24px sans-serif';
    spriteContext.textAlign = 'center';
    spriteContext.textBaseline = 'middle';
    spriteContext.fillStyle = '#fff';
    spriteContext.filter = 'blur(2px)';
    spriteContext.fillText('❄', SPRITE_SIZE / 2, SPRITE_SIZE / 2);

    const snowflakes = Array.from({ length: SNOWFLAKE_COUNT }, () => ({
      x: Math.random(),
      duration: 5000 + Math.random() * 5000,
      delay: Math.random() * 5000,
      opacity: 0.4 + Math.random() * 0.6,
      size: 10 + Math.random() * 10,
    }));
    let width = 0;
    let height = 0;
    let frameId;
    let elapsed = 0;
    let lastTime = null;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const draw = (time) => {
      if (lastTime !== null) elapsed += Math.min(time - lastTime, 100);
      lastTime = time;
      context.clearRect(0, 0, width, height);

      for (const flake of snowflakes) {
        if (elapsed < flake.delay) continue;
        const progress = ((elapsed - flake.delay) % flake.duration) / flake.duration;
        const size = flake.size * (SPRITE_SIZE / 24);
        context.save();
        context.globalAlpha = flake.opacity;
        context.translate(flake.x * width + progress * 20, -height * 0.1 + progress * height * 1.1);
        context.rotate(progress * Math.PI * 2);
        context.drawImage(sprite, -size / 2, -size / 2, size, size);
        context.restore();
      }

      frameId = window.requestAnimationFrame(draw);
    };

    const updateVisibility = () => {
      window.cancelAnimationFrame(frameId);
      lastTime = null;
      if (!document.hidden) frameId = window.requestAnimationFrame(draw);
    };

    resize();
    updateVisibility();
    window.addEventListener('resize', resize);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', updateVisibility);
    };
  }, [enabled]);

  return enabled ? <canvas ref={canvasRef} className={styles.snowCanvas} aria-hidden="true" /> : null;
}
