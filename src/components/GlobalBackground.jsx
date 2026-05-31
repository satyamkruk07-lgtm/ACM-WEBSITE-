import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const GlobalBackground = () => {
  const canvasRef = useRef(null);

  // High-performance Framer Motion tracking for the spotlight
  const mouseX = useMotionValue(typeof window !== 'undefined' ? window.innerWidth / 2 : 0);
  const mouseY = useMotionValue(typeof window !== 'undefined' ? window.innerHeight / 2 : 0);

  // Smooth springs for Parallax Orbs and Spotlight
  const smoothX = useSpring(mouseX, { stiffness: 40, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 40, damping: 20 });

  // Extremely subtle parallax translations for the massive orbs
  const parallaxX1 = useTransform(smoothX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [-30, 30]);
  const parallaxY1 = useTransform(smoothY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [-30, 30]);
  
  const parallaxX2 = useTransform(smoothX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [40, -40]);
  const parallaxY2 = useTransform(smoothY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [40, -40]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  // CANVAS: Floating Micro Particles (Apple/Vercel style organic dust)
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
        this.vx = (Math.random() - 0.5) * 0.1; // Extremely slow horizontal drift
        this.vy = -(Math.random() * 0.15 + 0.05); // Slow upward drift
        this.radius = Math.random() * 1.2 + 0.3; // Tiny size (1-2px)
        this.baseAlpha = Math.random() * 0.3 + 0.1; // Very subtle transparency
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around smoothly if they float off screen
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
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
      const numParticles = window.innerWidth < 768 ? 20 : 50; // Very sparse, elegant density
      for (let i = 0; i < numParticles; i++) particles.push(new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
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
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#050505] pointer-events-none">
      
      {/* LAYER 1: Ambient Volumetric Orbs (Deep Background) */}
      <div className="absolute inset-0 z-0 opacity-80 mix-blend-screen">
        
        {/* Deep Blue Orb */}
        <motion.div 
          style={{ x: parallaxX1, y: parallaxY1 }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.6, 0.8, 0.6] }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-[10%] -left-[10%] w-[60vw] h-[60vw] bg-[#2563EB]/20 rounded-full blur-[150px]" 
        />
        
        {/* Royal Purple Orb */}
        <motion.div 
          style={{ x: parallaxX2, y: parallaxY2 }}
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.7, 0.5] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute top-[20%] -right-[10%] w-[50vw] h-[50vw] bg-[#8B5CF6]/20 rounded-full blur-[150px]" 
        />
        
        {/* Cyan Accent Orb */}
        <motion.div 
          style={{ x: parallaxX1, y: parallaxY2 }}
          animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.6, 0.4] }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-[20%] left-[20%] w-[70vw] h-[40vw] bg-[#38BDF8]/15 rounded-full blur-[150px]" 
        />
      </div>

      {/* LAYER 2: Micro Particles Canvas */}
      <div className="absolute inset-0 z-10 opacity-70">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* LAYER 3: Dynamic Mouse Spotlight */}
      {/* Uses Framer Motion's template strings to smoothly track mouse coordinates for a radial gradient */}
      <motion.div
        className="absolute inset-0 z-20 pointer-events-none"
        style={{
          background: useTransform(
            [smoothX, smoothY],
            ([x, y]) => `radial-gradient(1000px circle at ${x}px ${y}px, rgba(255,255,255,0.04), transparent 40%)`
          )
        }}
      />
      
      {/* OVERLAY: Premium Noise Texture (Vercel Style) to prevent banding and add texture */}
      <div className="absolute inset-0 z-30 opacity-[0.02] pointer-events-none mix-blend-overlay bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIj48ZmlsdGVyIGlkPSJuIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iMSIgbnVtT2N0YXZlcz0iMiIgc3RpdGNoVGlsZXM9InN0aXRjaCIvPjwvZmlsdGVyPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbHRlcj0idXJsKCNuKSIvPjwvc3ZnPg==')]" />
      
    </div>
  );
};

export default GlobalBackground;
