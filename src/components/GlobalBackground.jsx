import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const GlobalBackground = () => {
  const canvasRef = useRef(null);

  // High-performance Framer Motion tracking for the spotlight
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

  // CANVAS: Tech Network & Particles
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
        this.vx = (Math.random() - 0.5) * 0.2; 
        this.vy = (Math.random() - 0.5) * 0.2;
        // Radius between 1 and 2 gives diameter between 2px and 4px
        this.radius = Math.random() * 1 + 1; 
        // Opacity between 0.2 and 0.5
        this.baseAlpha = Math.random() * 0.3 + 0.2; 
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Wrap around smoothly
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(168, 85, 247, ${this.baseAlpha})`; // Subtle purple/white tech dots
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      const numParticles = window.innerWidth < 768 ? 30 : 60; 
      for (let i = 0; i < numParticles; i++) particles.push(new Particle());
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update particles
      particles.forEach(p => p.update());
      
      // Draw Connection Lines
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const alpha = (1 - dist / 150) * 0.15; // Extremely subtle lines
            ctx.beginPath();
            ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`; // Blueish tech lines
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw dots on top
      particles.forEach(p => p.draw());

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
      
      {/* LAYER 1: Ambient Glow Layers (Hardly Visible) */}
      <div className="absolute inset-0 z-0">
        {/* Top Right Blue Glow */}
        <div 
          className="absolute -top-[20%] -right-[10%] w-[70vw] h-[70vw] rounded-full mix-blend-screen" 
          style={{ 
            backgroundColor: 'rgba(59,130,246,0.12)',
            filter: 'blur(400px)',
            transform: 'translateZ(0)' // Hardware acceleration
          }}
        />
        
        {/* Bottom Left Purple Glow */}
        <div 
          className="absolute -bottom-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full mix-blend-screen" 
          style={{ 
            backgroundColor: 'rgba(168,85,247,0.10)',
            filter: 'blur(400px)',
            transform: 'translateZ(0)'
          }}
        />
      </div>

      {/* LAYER 2: Animated Perspective Grid at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[50vh] z-10 overflow-hidden opacity-[0.05]">
        <div 
          className="absolute inset-0 w-full h-[200%] origin-bottom"
          style={{
            backgroundImage: `
              linear-gradient(to right, #ffffff 1px, transparent 1px),
              linear-gradient(to top, #ffffff 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
            transform: 'perspective(500px) rotateX(60deg) translateY(50px)',
          }}
        >
          {/* Fades out at the top of the grid to disappear smoothly */}
          <div className="absolute inset-0 bg-gradient-to-t from-transparent to-[#000000]" />
        </div>
      </div>

      {/* LAYER 3: Canvas (Tech Network) */}
      <div className="absolute inset-0 z-20">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      {/* LAYER 4: Mouse Spotlight */}
      <motion.div
        className="absolute inset-0 z-30 pointer-events-none"
        style={{
          background: useTransform(
            [smoothX, smoothY],
            ([x, y]) => `radial-gradient(circle at ${x}px ${y}px, rgba(59,130,246,0.15), transparent 300px)`
          )
        }}
      />
      
    </div>
  );
};

export default GlobalBackground;
