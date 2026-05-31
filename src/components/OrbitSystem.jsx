import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCode, FiPenTool, FiFileText, FiCpu } from 'react-icons/fi';
import { BsRocket } from 'react-icons/bs';

const DOMAINS = [
  { id: 'tech', label: 'Technical', icon: FiCode, color: '#38BDF8', angle: -90, members: 45, projects: 15, overview: 'Building the digital backbone of ACM, developing platforms, and solving complex algorithmic challenges.' },
  { id: 'research', label: 'Research', icon: FiCpu, color: '#10B981', angle: -18, members: 12, projects: 5, overview: 'Pushing the boundaries of what is possible in AI, ML, and emerging technologies.' },
  { id: 'design', label: 'Design', icon: FiPenTool, color: '#8B5CF6', angle: 54, members: 20, projects: 8, overview: 'Crafting pixel-perfect, highly intuitive, and futuristic user experiences.' },
  { id: 'content', label: 'Content', icon: FiFileText, color: '#EC4899', angle: 126, members: 15, projects: 20, overview: 'Distilling complex technical jargon into engaging, accessible content.' },
  { id: 'innovation', label: 'Innovation', icon: BsRocket, color: '#F43F5E', angle: 198, members: 18, projects: 6, overview: 'Incubating wild ideas and turning them into viable tech products.' },
];

const OrbitSystem = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [hoveredDomain, setHoveredDomain] = useState(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    
    // Core center
    let centerX = 0;
    let centerY = 0;

    const resize = () => {
      if (containerRef.current) {
        canvas.width = containerRef.current.clientWidth;
        canvas.height = containerRef.current.clientHeight;
        centerX = canvas.width / 2;
        centerY = canvas.height / 2;
      }
    };

    window.addEventListener('resize', resize);
    resize();

    const particles = [];
    
    // Spawn data particles continuously
    const spawnParticle = () => {
      const activeDomain = hoveredDomain ? DOMAINS.find(d => d.id === hoveredDomain) : DOMAINS[Math.floor(Math.random() * DOMAINS.length)];
      if (!activeDomain) return;

      const nodeEl = document.getElementById(`domain-${activeDomain.id}`);
      if (!nodeEl) return;

      const rect = nodeEl.getBoundingClientRect();
      const containerRect = canvas.getBoundingClientRect();
      const targetX = rect.left - containerRect.left + rect.width / 2;
      const targetY = rect.top - containerRect.top + rect.height / 2;

      // 50% chance to flow from core to node, 50% from node to core
      const fromCore = Math.random() > 0.5;

      particles.push({
        x: fromCore ? centerX : targetX,
        y: fromCore ? centerY : targetY,
        startX: fromCore ? centerX : targetX,
        startY: fromCore ? centerY : targetY,
        targetX: fromCore ? targetX : centerX,
        targetY: fromCore ? targetY : centerY,
        progress: 0,
        speed: (hoveredDomain === activeDomain.id) ? 0.02 : 0.005 + Math.random() * 0.005,
        color: activeDomain.color,
        size: (hoveredDomain === activeDomain.id) ? 3 : 1.5,
        domainId: activeDomain.id
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Spawn new particles occasionally
      if (Math.random() < (hoveredDomain ? 0.3 : 0.1)) {
        spawnParticle();
      }

      // Draw connection lines
      DOMAINS.forEach(domain => {
        const nodeEl = document.getElementById(`domain-${domain.id}`);
        if (!nodeEl) return;

        const rect = nodeEl.getBoundingClientRect();
        const containerRect = canvas.getBoundingClientRect();
        const nodeX = rect.left - containerRect.left + rect.width / 2;
        const nodeY = rect.top - containerRect.top + rect.height / 2;

        const isHovered = hoveredDomain === domain.id;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(nodeX, nodeY);
        
        const grad = ctx.createLinearGradient(centerX, centerY, nodeX, nodeY);
        grad.addColorStop(0, isHovered ? `${domain.color}80` : 'rgba(255,255,255,0.05)');
        grad.addColorStop(1, isHovered ? domain.color : 'rgba(255,255,255,0.05)');
        
        ctx.strokeStyle = grad;
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();

        // Pulsing line effect if hovered
        if (isHovered) {
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.lineTo(nodeX, nodeY);
            ctx.strokeStyle = `${domain.color}40`;
            ctx.lineWidth = 6;
            ctx.stroke();
        }
      });

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.progress += p.speed;

        if (p.progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        p.x = p.startX + (p.targetX - p.startX) * p.progress;
        p.y = p.startY + (p.targetY - p.startY) * p.progress;

        const isHovered = hoveredDomain === p.domainId;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowColor = p.color;
        ctx.shadowBlur = isHovered ? 15 : 5;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [hoveredDomain]);

  return (
    <section className="relative min-h-[1000px] py-32 flex flex-col justify-center items-center bg-transparent overflow-hidden font-sans">
      
      {/* HEADER */}
      <div className="container mx-auto px-6 relative z-10 text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase mb-4 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
            Command Center
          </div>
          <h2 className="text-5xl md:text-6xl font-heading font-black mb-6 text-white tracking-tight">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#38BDF8] via-[#8B5CF6] to-[#EC4899]">Domains</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-lg leading-relaxed">
            A collaborative network of specialized domains working together to drive innovation, technology, creativity, and community growth.
          </p>
        </motion.div>
      </div>

      {/* HOLOGRAM NETWORK CONTAINER */}
      <div 
        ref={containerRef} 
        className="relative w-full max-w-[1200px] h-[700px] flex items-center justify-center z-10 perspective-1000"
      >
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 z-0 pointer-events-none w-full h-full"
        />

        {/* ACM CORE HUB */}
        <div className="absolute z-20 flex items-center justify-center pointer-events-none">
          {/* Reactive Hover Burst */}
          <motion.div 
            animate={{ 
              scale: hoveredDomain ? 1.5 : 1, 
              opacity: hoveredDomain ? 0.6 : 0.2 
            }}
            transition={{ type: "spring", stiffness: 200, damping: 20 }}
            className="absolute inset-0 rounded-full blur-[60px]"
            style={{ 
              backgroundColor: hoveredDomain ? DOMAINS.find(d => d.id === hoveredDomain)?.color : '#2563EB' 
            }}
          />
          
          <div className="relative w-48 h-48 rounded-full bg-[#050505]/80 backdrop-blur-2xl border border-white/10 flex flex-col items-center justify-center shadow-[0_0_60px_rgba(37,99,235,0.3)] z-10">
            {/* Inner holographic rings */}
            <div className="absolute inset-2 rounded-full border border-white/5 border-dashed animate-[spin_20s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-primary/20 border-dotted animate-[spin_15s_linear_infinite_reverse]" />
            <div className="absolute inset-6 rounded-full border border-[#8B5CF6]/20 border-solid animate-[spin_25s_linear_infinite]" />
            
            <span className="font-heading font-black text-5xl text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">ACM</span>
            <span className="text-[#38BDF8] text-[10px] font-mono tracking-[0.4em] mt-2 uppercase font-bold">Core Engine</span>
          </div>
        </div>

        {/* 5 FLOATING DOMAIN CARDS (ORBITING) */}
        <motion.div 
          className="absolute inset-0 z-30"
          animate={{ rotate: 360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
        >
          {DOMAINS.map((domain, index) => {
          // Calculate circular positions mathematically
          const radius = typeof window !== 'undefined' && window.innerWidth < 768 ? 150 : 350; // Responsive radius
          const radian = (domain.angle * Math.PI) / 180;
          const x = Math.cos(radian) * radius;
          const y = Math.sin(radian) * radius;
          const isHovered = hoveredDomain === domain.id;
          const isAnyHovered = hoveredDomain !== null;

          return (
            <div
              key={`wrapper-${domain.id}`}
              className="absolute top-1/2 left-1/2"
              style={{
                transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
              }}
            >
              {/* Counter-rotation to keep cards upright */}
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              >
                <motion.div
                  id={`domain-${domain.id}`}
                  initial={{ y: 0 }}
                  animate={{ 
                    y: isHovered ? -10 : [0, -15, 0], // Bobbing effect when not hovered
                    scale: isHovered ? 1.05 : (isAnyHovered ? 0.95 : 1),
                    opacity: isAnyHovered && !isHovered ? 0.4 : 1
                  }}
                  transition={{ 
                    y: { duration: 4 + index, repeat: Infinity, ease: "easeInOut" },
                    scale: { type: "spring", stiffness: 300, damping: 20 },
                    opacity: { duration: 0.3 }
                  }}
                  onMouseEnter={() => setHoveredDomain(domain.id)}
                  onMouseLeave={() => setHoveredDomain(null)}
                >
              {/* Glassmorphism Card */}
              <div 
                className="relative flex flex-col p-5 w-[260px] rounded-2xl bg-[#0B1020]/60 backdrop-blur-xl border border-white/10 cursor-pointer overflow-hidden transition-all duration-300"
                style={{ 
                  boxShadow: isHovered ? `0 20px 50px -10px ${domain.color}50, inset 0 0 20px ${domain.color}20` : '0 10px 30px -10px rgba(0,0,0,0.8)',
                  borderColor: isHovered ? `${domain.color}80` : 'rgba(255,255,255,0.1)'
                }}
              >
                {/* Glow Background inside card */}
                <div 
                  className="absolute -top-10 -right-10 w-32 h-32 rounded-full blur-[40px] opacity-30 transition-opacity duration-300"
                  style={{ backgroundColor: domain.color, opacity: isHovered ? 0.6 : 0.2 }}
                />

                <div className="flex items-center gap-4 relative z-10 mb-2">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10 bg-black/40 shadow-inner">
                    <domain.icon className="text-2xl" style={{ color: domain.color }} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-wide">{domain.label}</h3>
                    <div className="text-[10px] uppercase tracking-wider text-muted font-mono">{domain.members} Members</div>
                  </div>
                </div>

                {/* Expandable Description Area */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ height: 0, opacity: 0, marginTop: 0 }}
                      animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
                      exit={{ height: 0, opacity: 0, marginTop: 0 }}
                      className="relative z-10 overflow-hidden"
                    >
                      <p className="text-sm text-gray-300 leading-relaxed mb-4">
                        {domain.overview}
                      </p>
                      <div className="flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                        <span className="text-muted">Active Projects:</span>
                        <span className="font-bold text-white">{domain.projects}</span>
                      </div>
                    </motion.div>
                  )}
                  </AnimatePresence>

                </div>
              </motion.div>
            </motion.div>
          </div>
        );
        })}
        </motion.div>
      </div>
    </section>
  );
};

export default OrbitSystem;
