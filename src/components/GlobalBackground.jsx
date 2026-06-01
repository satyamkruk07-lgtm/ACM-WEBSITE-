import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const GlobalBackground = () => {
  const canvasRef = useRef(null);

  // 1. Mouse-following Glow Tracking
  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

  const smoothX = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 50, damping: 20 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // 2 & 5. Floating Tech Particles & Connection Lines (Tech Network)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    
    let animationId;
    let particles = [];
    
    let mx = -1000;
    let my = -1000;

    const handleMouse = (e) => {
      mx = e.clientX;
      my = e.clientY;
    };
    window.addEventListener('mousemove', handleMouse);

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        // Base drift speed
        this.baseVx = (Math.random() - 0.5) * 0.3;
        this.baseVy = (Math.random() - 0.5) * 0.3;
        this.vx = this.baseVx;
        this.vy = this.baseVy;
        // 1px-3px diameter (more visible)
        this.radius = Math.random() * 1.5 + 1.0;
        // Opacity 0.15 - 0.45 (Reduced by 40% to be less distracting)
        this.baseAlpha = Math.random() * 0.3 + 0.15;
      }

      update() {
        const dx = mx - this.x;
        const dy = my - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Interactive movement when mouse is near
        if (dist < 200 && dist > 0) {
          const force = (200 - dist) / 200;
          // Slight repel + swirl effect instead of direct attraction to prevent clustering
          this.vx -= (dx / dist) * force * 0.2;
          this.vy -= (dy / dist) * force * 0.2;
          this.vx += (dy / dist) * force * 0.2; // swirl x
          this.vy -= (dx / dist) * force * 0.2; // swirl y
        }

        // Stronger friction to return to base speed quickly after mouse leaves
        this.vx += (this.baseVx - this.vx) * 0.05;
        this.vy += (this.baseVy - this.vy) * 0.05;

        // Apply a strict speed limit to prevent chaotic flying
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        if (speed > 1.5) {
          this.vx = (this.vx / speed) * 1.5;
          this.vy = (this.vy / speed) * 1.5;
        }

        this.x += this.vx;
        this.y += this.vy;

        // Wrap around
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
      // Reduced star count so it's not overwhelming
      const numParticles = window.innerWidth < 768 ? 30 : 60;
      for (let i = 0; i < numParticles; i++) particles.push(new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update & Draw Stars
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      animationId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', resize);
    resize();
    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#000000] pointer-events-none">
      {/* 2 & 5. Tech Network Canvas (Stars) */}
      <div className="absolute inset-0 z-10">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* 1. Mouse-following Glow */}
      <motion.div
        className="absolute inset-0 z-20 pointer-events-none mix-blend-screen"
        style={{
          background: useTransform(
            [smoothX, smoothY],
            ([x, y]) => `radial-gradient(300px circle at ${x}px ${y}px, rgba(59,130,246,0.15), transparent)`
          )
        }}
      />
      
    </div>
  );
};

export default GlobalBackground;
