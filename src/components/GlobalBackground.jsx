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
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        // Slow float
        this.vx = (Math.random() - 0.5) * 0.15;
        this.vy = (Math.random() - 0.5) * 0.15;
        // 2px-4px diameter (radius 1-2)
        this.radius = Math.random() * 1 + 1;
        // Opacity 0.2 - 0.5
        this.baseAlpha = Math.random() * 0.3 + 0.2;
      }

      update() {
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
      // Minimal quantity
      const numParticles = window.innerWidth < 768 ? 20 : 45;
      for (let i = 0; i < numParticles; i++) particles.push(new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update & Draw Nodes
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      // Draw Connection Lines (Tech Network)
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            // Fade out the line based on distance
            const lineAlpha = (1 - dist / 150) * 0.15;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha})`;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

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
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#000000] pointer-events-none">
      
      {/* 4. Ambient Glow Layers */}
      {/* Top Right Blue Glow */}
      <div 
        className="absolute -top-[10%] -right-[10%] w-[60vw] h-[60vw] bg-[#3B82F6] rounded-full mix-blend-screen pointer-events-none" 
        style={{ opacity: 0.12, filter: 'blur(400px)' }} 
      />
      
      {/* Bottom Left Purple Glow */}
      <div 
        className="absolute -bottom-[10%] -left-[10%] w-[50vw] h-[50vw] bg-[#A855F7] rounded-full mix-blend-screen pointer-events-none" 
        style={{ opacity: 0.10, filter: 'blur(400px)' }} 
      />

      {/* 3. Animated Grid at Bottom (Perspective) */}
      <div className="absolute bottom-0 left-0 w-full h-[50vh] z-0 overflow-hidden pointer-events-none" style={{ perspective: '1000px' }}>
        <motion.div 
          className="absolute inset-[-100%] w-[300%] h-[300%]"
          style={{
            backgroundSize: '40px 40px',
            backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
            transformOrigin: 'top center',
            transform: 'rotateX(75deg) translateY(-20%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 10%, black 80%, transparent 100%)',
            maskImage: 'linear-gradient(to bottom, transparent 10%, black 80%, transparent 100%)',
          }}
          animate={{ y: [0, 40] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* 2 & 5. Tech Network Canvas */}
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
