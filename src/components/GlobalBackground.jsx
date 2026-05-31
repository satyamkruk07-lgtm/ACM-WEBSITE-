import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const GlobalBackground = () => {
  const canvasRef = useRef(null);
  
  // High-performance mutable ref for mouse coordinates (for canvas)
  const mouseRef = useRef({ x: 0, y: 0, isActive: false });
  
  // Framer Motion values for smooth parallax effects
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smoothX = useSpring(mx, { stiffness: 50, damping: 20 });
  const smoothY = useSpring(my, { stiffness: 50, damping: 20 });
  
  // Parallax layers (different depth speeds)
  const bgX = useTransform(smoothX, [-1, 1], [-20, 20]);
  const bgY = useTransform(smoothY, [-1, 1], [-20, 20]);
  
  const midX = useTransform(smoothX, [-1, 1], [-40, 40]);
  const midY = useTransform(smoothY, [-1, 1], [-40, 40]);
  
  const frontX = useTransform(smoothX, [-1, 1], [-80, 80]);
  const frontY = useTransform(smoothY, [-1, 1], [-80, 80]);

  useEffect(() => {
    const handleMouseMove = (e) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.isActive = true;
      
      const normX = (e.clientX / window.innerWidth) * 2 - 1;
      const normY = (e.clientY / window.innerHeight) * 2 - 1;
      mx.set(normX);
      my.set(normY);
    };
    
    const handleMouseLeave = () => {
      mouseRef.current.isActive = false;
      mx.set(0);
      my.set(0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.body.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.body.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [mx, my]);

  // CANVAS: Starfield and Neural Network Engine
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
      constructor(isStar) {
        this.isStar = isStar;
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        // Stars are slow and tiny. Neural nodes are faster and slightly larger.
        this.vx = (Math.random() - 0.5) * (isStar ? 0.2 : 0.8);
        this.vy = (Math.random() - 0.5) * (isStar ? 0.2 : 0.8);
        this.radius = isStar ? Math.random() * 1.5 : Math.random() * 2 + 1;
        this.baseColor = isStar ? 'rgba(255, 255, 255, ' : 'rgba(56, 189, 248, '; // White vs Cyan
        this.alpha = isStar ? Math.random() * 0.5 + 0.1 : Math.random() * 0.8 + 0.2;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off edges
        if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

        // Neural nodes react to mouse
        if (!this.isStar && mouseRef.current.isActive) {
          const dx = mouseRef.current.x - this.x;
          const dy = mouseRef.current.y - this.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 200) {
            // Subtle attraction to mouse
            this.x += dx * 0.01;
            this.y += dy * 0.01;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = this.baseColor + this.alpha + ')';
        if (!this.isStar) {
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(56, 189, 248, 0.8)';
        }
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    const initParticles = () => {
      particles = [];
      const numStars = window.innerWidth < 768 ? 50 : 150;
      const numNeuralNodes = window.innerWidth < 768 ? 30 : 70;
      
      for (let i = 0; i < numStars; i++) particles.push(new Particle(true));
      for (let i = 0; i < numNeuralNodes; i++) particles.push(new Particle(false));
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const neuralNodes = particles.filter(p => !p.isStar);

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      // Draw Neural Network connections
      ctx.lineWidth = 0.5;
      for (let i = 0; i < neuralNodes.length; i++) {
        for (let j = i + 1; j < neuralNodes.length; j++) {
          const dx = neuralNodes[i].x - neuralNodes[j].x;
          const dy = neuralNodes[i].y - neuralNodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 150) {
            const alpha = 1 - dist / 150;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha * 0.5})`;
            ctx.moveTo(neuralNodes[i].x, neuralNodes[i].y);
            ctx.lineTo(neuralNodes[j].x, neuralNodes[j].y);
            ctx.stroke();
          }
        }

        // Draw connections to mouse cursor
        if (mouseRef.current.isActive) {
          const dx = neuralNodes[i].x - mouseRef.current.x;
          const dy = neuralNodes[i].y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 200) {
            const alpha = 1 - dist / 200;
            ctx.beginPath();
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha * 0.8})`; // Purple connections to mouse
            ctx.moveTo(neuralNodes[i].x, neuralNodes[i].y);
            ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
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
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#020617] pointer-events-none">
      
      {/* LAYER 4: Aurora Energy Layer (Deepest) */}
      <motion.div style={{ x: bgX, y: bgY }} className="absolute inset-0 z-0">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[10%] -left-[10%] w-[70vw] h-[70vw] bg-[#2563EB]/15 rounded-full blur-[150px] mix-blend-screen" 
        />
        <motion.div 
          animate={{ scale: [1, 1.3, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute top-[20%] -right-[10%] w-[60vw] h-[60vw] bg-[#8B5CF6]/15 rounded-full blur-[150px] mix-blend-screen" 
        />
        <motion.div 
          animate={{ y: [0, -100, 0], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-[20%] left-[20%] w-[80vw] h-[40vw] bg-[#38BDF8]/10 rounded-full blur-[150px] mix-blend-screen" 
        />
      </motion.div>

      {/* LAYER 1 & 2: Starfield and Neural Network Canvas */}
      <motion.div style={{ x: midX, y: midY }} className="absolute inset-[-50px] z-10">
        <canvas ref={canvasRef} className="w-full h-full" />
      </motion.div>

      {/* LAYER 3: ACM Circuit Traces */}
      <motion.div style={{ x: frontX, y: frontY }} className="absolute inset-[-100px] z-20 opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="circuitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="50%" stopColor="#8B5CF6" stopOpacity="1" />
              <stop offset="100%" stopColor="#EC4899" stopOpacity="0" />
            </linearGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Animated circuit paths */}
          <motion.path
            d="M 100,100 L 300,100 L 350,150 L 500,150 L 550,200 L 800,200"
            fill="none"
            stroke="url(#circuitGrad)"
            strokeWidth="2"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0 }}
          />
          <motion.path
            d="M 900,100 L 700,100 L 650,150 L 400,150 L 350,250 L 100,250"
            fill="none"
            stroke="url(#circuitGrad)"
            strokeWidth="1.5"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          />
          <motion.path
            d="M 200,800 L 200,600 L 250,550 L 400,550 L 450,400 L 800,400"
            fill="none"
            stroke="url(#circuitGrad)"
            strokeWidth="2"
            filter="url(#glow)"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 4 }}
          />
        </svg>
      </motion.div>

      {/* OVERLAY: Cinematic Vignette (Deepens edges for readability) */}
      <div className="absolute inset-0 z-50 shadow-[inset_0_0_250px_rgba(2,6,23,1)] pointer-events-none" />
      <div className="absolute inset-0 z-50 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-50" />
      
    </div>
  );
};

export default GlobalBackground;
