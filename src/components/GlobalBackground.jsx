import { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const GlobalBackground = () => {
  const canvasRef = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });
  const glowBackground = useTransform(
    [smoothX, smoothY],
    ([x, y]) => `radial-gradient(280px circle at ${x}px ${y}px, rgba(59,130,246,0.13), transparent)`
  );

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: true });

    let animationId;
    let particles = [];
    let mx = -1000;
    let my = -1000;

    const handleMouse = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.baseVx = (Math.random() - 0.5) * 0.25;
        this.baseVy = (Math.random() - 0.5) * 0.25;
        this.vx = this.baseVx;
        this.vy = this.baseVy;
        this.radius = Math.random() * 1.4 + 0.9;
        this.baseAlpha = Math.random() * 0.28 + 0.14;
      }

      update() {
        const dx = mx - this.x;
        const dy = my - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 180 && dist > 0) {
          const force = (180 - dist) / 180;
          this.vx -= (dx / dist) * force * 0.16;
          this.vy -= (dy / dist) * force * 0.16;
        }

        this.vx += (this.baseVx - this.vx) * 0.05;
        this.vy += (this.baseVy - this.vy) * 0.05;

        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${this.baseAlpha})`;
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const numParticles = window.innerWidth < 768 ? 28 : 55;
      for (let i = 0; i < numParticles; i += 1) {
        particles.push(new Particle());
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => p.draw());
    };

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
      if (prefersReducedMotion) drawStatic();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.update();
        p.draw();
      });
      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    if (!prefersReducedMotion) {
      window.addEventListener('mousemove', handleMouse);
    }

    resize();
    if (!prefersReducedMotion) {
      animate();
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouse);
      if (animationId) cancelAnimationFrame(animationId);
    };
  }, [prefersReducedMotion]);

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 overflow-hidden bg-[#000000] pointer-events-none">
      <div className="absolute inset-0 z-10">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {!prefersReducedMotion && (
        <motion.div
          className="absolute inset-0 z-20 pointer-events-none mix-blend-screen"
          style={{ background: glowBackground }}
        />
      )}
    </div>
  );
};

export default GlobalBackground;
