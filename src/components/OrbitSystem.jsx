import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { FiCode, FiPenTool, FiFileText, FiCpu, FiCalendar, FiUsers, FiVolume2, FiX } from 'react-icons/fi';
import { BsRocket } from 'react-icons/bs';
import { motion, AnimatePresence } from 'framer-motion';

const DOMAINS = [
  // Inner Orbit
  { id: 'tech', label: 'Technical', icon: FiCode, color: '#38BDF8', orbit: 1, angleOffset: 0, members: 45, projects: 15, lead: 'Alex Mercer', tech: ['React', 'Node.js', 'Python', 'Docker'], overview: 'Building the digital backbone of ACM, developing platforms, and solving complex algorithmic challenges.' },
  { id: 'design', label: 'Design', icon: FiPenTool, color: '#8B5CF6', orbit: 1, angleOffset: 120, members: 20, projects: 8, lead: 'Sarah Chen', tech: ['Figma', 'Adobe CC', 'Spline', 'Procreate'], overview: 'Crafting pixel-perfect, highly intuitive, and futuristic user experiences.' },
  { id: 'content', label: 'Content', icon: FiFileText, color: '#EC4899', orbit: 1, angleOffset: 240, members: 15, projects: 20, lead: 'Marcus Ray', tech: ['Copywriting', 'SEO', 'Technical Writing'], overview: 'Distilling complex technical jargon into engaging, accessible content for the community.' },
  
  // Middle Orbit
  { id: 'research', label: 'Research', icon: FiCpu, color: '#10B981', orbit: 2, angleOffset: 45, members: 12, projects: 5, lead: 'Dr. Emily Voss', tech: ['Machine Learning', 'TensorFlow', 'Data Science'], overview: 'Pushing the boundaries of what is possible in AI, ML, and emerging technologies.' },
  { id: 'events', label: 'Events', icon: FiCalendar, color: '#F59E0B', orbit: 2, angleOffset: 165, members: 30, projects: 25, lead: 'Jason Wu', tech: ['Event Management', 'Logistics', 'Networking'], overview: 'Orchestrating massive hackathons, tech talks, and community-building bootcamps.' },
  { id: 'innovation', label: 'Innovation', icon: BsRocket, color: '#F43F5E', orbit: 2, angleOffset: 285, members: 18, projects: 6, lead: 'Zara Ali', tech: ['Prototyping', 'Product Strategy', 'IoT'], overview: 'Incubating wild ideas and turning them into viable, game-changing tech products.' },
  
  // Outer Orbit
  { id: 'marketing', label: 'Marketing', icon: FiVolume2, color: '#EAB308', orbit: 3, angleOffset: 90, members: 25, projects: 30, lead: 'Liam Smith', tech: ['Social Media', 'Analytics', 'Growth Hacking'], overview: 'Amplifying the ACM voice across all digital channels and expanding our global reach.' },
  { id: 'community', label: 'Community', icon: FiUsers, color: '#14B8A6', orbit: 3, angleOffset: 270, members: 50, projects: 0, lead: 'Maya Patel', tech: ['Discord', 'Community Mgmt', 'Mentorship'], overview: 'Fostering a welcoming, inclusive, and highly active network of tech enthusiasts.' },
];

const ORBIT_RADII = { 1: 180, 2: 280, 3: 380 };
const ORBIT_SPEEDS = { 1: 30000, 2: 45000, 3: 60000 };

const OrbitSystem = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [hoveredDomain, setHoveredDomain] = useState(null);
  const [selectedDomain, setSelectedDomain] = useState(null);

  // Canvas for connecting lines & pulses
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationId;
    
    const drawLines = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const time = Date.now();

      // Draw Orbit Rings
      [1, 2, 3].forEach(layer => {
        ctx.beginPath();
        ctx.arc(centerX, centerY, ORBIT_RADII[layer], 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
        ctx.lineWidth = layer === 2 ? 1.5 : 1;
        if (layer === 3) ctx.setLineDash([5, 10]);
        else ctx.setLineDash([]);
        ctx.stroke();
      });
      ctx.setLineDash([]); // Reset

      // Get current absolute positions of nodes
      const nodes = document.querySelectorAll('.domain-node-anchor');
      nodes.forEach((node, index) => {
        const rect = node.getBoundingClientRect();
        const containerRect = canvas.getBoundingClientRect();
        const nodeX = rect.left - containerRect.left + rect.width / 2;
        const nodeY = rect.top - containerRect.top + rect.height / 2;

        const domain = DOMAINS[index];
        const isHovered = hoveredDomain === domain.id;

        // Base connection line
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(nodeX, nodeY);
        
        const grad = ctx.createLinearGradient(centerX, centerY, nodeX, nodeY);
        grad.addColorStop(0, 'rgba(37, 99, 235, 0.2)');
        grad.addColorStop(1, isHovered ? domain.color : 'rgba(255, 255, 255, 0.05)');
        
        ctx.strokeStyle = grad;
        ctx.lineWidth = isHovered ? 2.5 : 1;
        ctx.stroke();

        // Animated Energy Pulse traveling to node
        const progress = ((time + index * 700) % 3000) / 3000;
        const pulseX = centerX + (nodeX - centerX) * progress;
        const pulseY = centerY + (nodeY - centerY) * progress;
        
        ctx.beginPath();
        ctx.arc(pulseX, pulseY, isHovered ? 3 : 2, 0, Math.PI * 2);
        ctx.fillStyle = domain.color;
        ctx.shadowColor = domain.color;
        ctx.shadowBlur = isHovered ? 15 : 8;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow for next drawings
      });

      animationId = requestAnimationFrame(drawLines);
    };

    const resizeCanvas = () => {
      if (containerRef.current) {
        canvas.width = containerRef.current.clientWidth;
        canvas.height = containerRef.current.clientHeight;
      }
    };

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    drawLines();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [hoveredDomain]);

  // Anime.js continuous rotation setup
  useEffect(() => {
    const animations = [];
    
    [1, 2, 3].forEach((layer) => {
      const orbitAnim = anime({
        targets: `.orbit-ring-${layer}`,
        rotate: layer % 2 === 0 ? [-360, 0] : [0, 360], // Middle orbit goes reverse
        duration: ORBIT_SPEEDS[layer],
        easing: 'linear',
        loop: true,
      });
      
      const counterAnim = anime({
        targets: `.counter-rotate-${layer}`,
        rotate: layer % 2 === 0 ? [360, 0] : [0, -360], // Counter rotate exactly opposite
        duration: ORBIT_SPEEDS[layer],
        easing: 'linear',
        loop: true,
      });

      animations.push(orbitAnim, counterAnim);
    });

    // Particle background animation
    anime({
      targets: '.bg-particle',
      translateY: () => anime.random(-150, 150),
      translateX: () => anime.random(-150, 150),
      scale: () => anime.random(0.2, 1.5),
      opacity: [0, 0.8, 0],
      duration: () => anime.random(3000, 8000),
      easing: 'easeInOutSine',
      direction: 'alternate',
      loop: true
    });

    return () => {
      animations.forEach(a => a.pause());
    };
  }, []);

  return (
    <section className="relative min-h-[1200px] py-32 flex flex-col justify-center items-center bg-[#020617] overflow-hidden font-sans">
      
      {/* --- BACKGROUND ENVIRONMENT --- */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Deep Tech Grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGcgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiIGZpbGw9Im5vbmUiPjxwYXRoIGQ9Ik0wLDYwIEw2MCwwIi8+PHBhdGggZD0iTTYwLDYwIEwwLDAiLz48L2c+PC9zdmc+')] opacity-50" />
        
        {/* Ambient Aurora Glows */}
        <motion.div 
          animate={{ scale: [1, 1.3, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-0 left-0 w-[50vw] h-[50vw] bg-primary/10 rounded-full blur-[150px] mix-blend-screen" 
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-0 right-0 w-[60vw] h-[60vw] bg-[#8B5CF6]/10 rounded-full blur-[150px] mix-blend-screen" 
        />
        
        {/* Floating Background Particles */}
        {Array.from({ length: 40 }).map((_, i) => (
          <div 
            key={i}
            className="bg-particle absolute bg-white rounded-full shadow-[0_0_8px_#fff]"
            style={{
              width: Math.random() > 0.8 ? '3px' : '1px',
              height: Math.random() > 0.8 ? '3px' : '1px',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: 0 // Anime.js handles this
            }}
          />
        ))}
      </div>

      {/* --- HEADER --- */}
      <div className="container mx-auto px-6 relative z-10 text-center mb-24">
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

      {/* --- ORBIT SYSTEM CONTAINER --- */}
      <div 
        ref={containerRef} 
        className="relative w-[1000px] max-w-full h-[800px] flex items-center justify-center z-10"
      >
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 z-0 pointer-events-none w-full h-full"
        />

        {/* ACM CORE HUB */}
        <div className="absolute z-20 flex items-center justify-center pointer-events-none">
          {/* Pulsing Outer Glow */}
          <div className="absolute inset-0 bg-primary/20 rounded-full blur-[40px] animate-pulse" />
          
          <div className="relative w-40 h-40 rounded-full bg-[#0B1020]/90 backdrop-blur-xl border-2 border-primary/60 flex flex-col items-center justify-center shadow-[0_0_60px_rgba(37,99,235,0.5)] z-10 pointer-events-auto cursor-pointer hover:scale-105 transition-transform duration-500">
            <span className="font-heading font-black text-4xl text-white drop-shadow-[0_0_15px_#fff]">ACM</span>
            <span className="text-[#38BDF8] text-[10px] font-mono tracking-[0.3em] mt-1 uppercase font-bold">Core Hub</span>
            
            {/* Spinning Technical Rings inside core */}
            <div className="absolute inset-2 rounded-full border border-[#8B5CF6]/40 border-dashed animate-[spin_8s_linear_infinite]" />
            <div className="absolute inset-4 rounded-full border border-primary/30 border-dotted animate-[spin_12s_linear_infinite_reverse]" />
          </div>
          
          {/* Outward Energy Ripples */}
          <div className="absolute inset-0 rounded-full border-2 border-primary/40 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
          <div className="absolute inset-0 rounded-full border border-[#8B5CF6]/30 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite_1.5s]" />
        </div>

        {/* ORBIT LAYERS */}
        {[1, 2, 3].map(layer => {
          const radius = ORBIT_RADII[layer];
          const layerDomains = DOMAINS.filter(d => d.orbit === layer);
          
          return (
            <div 
              key={`layer-${layer}`} 
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 orbit-ring-${layer} pointer-events-none`}
              style={{ width: radius * 2, height: radius * 2 }}
            >
              {layerDomains.map((domain, index) => {
                const Icon = domain.icon;
                const radian = (domain.angleOffset * Math.PI) / 180;
                const x = Math.cos(radian) * radius;
                const y = Math.sin(radian) * radius;
                const isHovered = hoveredDomain === domain.id;

                return (
                  <div 
                    key={domain.id}
                    className="absolute top-1/2 left-1/2"
                    style={{ transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` }}
                  >
                    {/* The counter-rotate div prevents the icon and cards from spinning upside down */}
                    <div 
                      className={`counter-rotate-${layer} domain-node-anchor relative pointer-events-auto`}
                      onMouseEnter={() => setHoveredDomain(domain.id)}
                      onMouseLeave={() => setHoveredDomain(null)}
                      onClick={() => setSelectedDomain(domain)}
                    >
                      {/* Interactive Node */}
                      <motion.div 
                        animate={{ scale: isHovered ? 1.2 : 1 }}
                        className="w-16 h-16 rounded-full bg-[#0B1020]/90 backdrop-blur-xl border cursor-pointer flex items-center justify-center relative z-20"
                        style={{ 
                          borderColor: isHovered ? domain.color : 'rgba(255,255,255,0.15)',
                          boxShadow: isHovered ? `0 0 30px ${domain.color}80, inset 0 0 20px ${domain.color}40` : `0 0 15px rgba(0,0,0,0.5)`
                        }}
                      >
                        <Icon 
                          className="text-2xl" 
                          style={{ color: isHovered ? '#fff' : domain.color, filter: isHovered ? `drop-shadow(0 0 5px ${domain.color})` : 'none' }}
                        />
                        
                        {/* Always visible label on bottom */}
                        <div className="absolute -bottom-7 whitespace-nowrap text-xs font-bold tracking-wider" style={{ color: isHovered ? '#fff' : 'rgba(255,255,255,0.6)' }}>
                          {domain.label}
                        </div>
                      </motion.div>

                      {/* Hover Info Card (Expands to the right or left depending on position) */}
                      <AnimatePresence>
                        {isHovered && (
                          <motion.div 
                            initial={{ opacity: 0, scale: 0.8, x: x > 0 ? 10 : -10, y: '-50%' }}
                            animate={{ opacity: 1, scale: 1, x: x > 0 ? 30 : -30, y: '-50%' }}
                            exit={{ opacity: 0, scale: 0.8, x: x > 0 ? 10 : -10, y: '-50%' }}
                            className={`absolute top-1/2 z-30 w-56 p-4 rounded-xl bg-[#020617]/80 backdrop-blur-2xl border border-white/10 ${x > 0 ? 'left-full' : 'right-full'}`}
                            style={{ boxShadow: `0 10px 40px ${domain.color}30`, borderLeft: x > 0 ? `3px solid ${domain.color}` : undefined, borderRight: x < 0 ? `3px solid ${domain.color}` : undefined }}
                          >
                            <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                              <Icon style={{ color: domain.color }} /> {domain.label}
                            </h4>
                            <div className="space-y-1 text-xs text-muted mb-3">
                              {domain.tech.slice(0, 3).map((t, i) => (
                                <div key={i} className="flex items-center gap-2">
                                  <div className="w-1 h-1 rounded-full" style={{ backgroundColor: domain.color }} />
                                  {t}
                                </div>
                              ))}
                            </div>
                            <div className="flex justify-between items-center pt-2 border-t border-white/10 text-xs">
                              <div><span className="text-white font-bold">{domain.members}</span> Members</div>
                              <div><span className="text-white font-bold">{domain.projects}</span> Projects</div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>

      {/* --- CLICK MODAL (Full Screen Overlay) --- */}
      <AnimatePresence>
        {selectedDomain && (
          <motion.div 
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
            animate={{ opacity: 1, backdropFilter: 'blur(20px)' }}
            exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
          >
            {/* Modal Overlay Background */}
            <div className="absolute inset-0 bg-[#020617]/70" onClick={() => setSelectedDomain(null)} />
            
            <motion.div 
              className="relative w-full max-w-3xl bg-[#0B1020] border rounded-2xl overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.8)]"
              style={{ borderColor: `${selectedDomain.color}50` }}
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              {/* Modal Header */}
              <div 
                className="px-8 py-8 relative overflow-hidden"
                style={{ background: `linear-gradient(135deg, ${selectedDomain.color}20, transparent)` }}
              >
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-[80px]" style={{ backgroundColor: `${selectedDomain.color}30` }} />
                
                <button 
                  onClick={() => setSelectedDomain(null)}
                  className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors bg-white/5 hover:bg-white/10 p-2 rounded-full"
                >
                  <FiX className="text-xl" />
                </button>

                <div className="flex items-center gap-4 relative z-10">
                  <div 
                    className="w-16 h-16 rounded-xl flex items-center justify-center shadow-lg"
                    style={{ backgroundColor: `${selectedDomain.color}20`, border: `1px solid ${selectedDomain.color}50` }}
                  >
                    <selectedDomain.icon className="text-3xl" style={{ color: selectedDomain.color }} />
                  </div>
                  <div>
                    <div className="text-sm font-bold tracking-widest uppercase mb-1" style={{ color: selectedDomain.color }}>Domain Overview</div>
                    <h3 className="text-4xl font-heading font-black text-white">{selectedDomain.label}</h3>
                  </div>
                </div>
              </div>

              {/* Modal Body */}
              <div className="px-8 py-8 grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-white/5 bg-[#020617]/50">
                <div>
                  <h4 className="text-white font-bold mb-3 border-b border-white/10 pb-2">Mission</h4>
                  <p className="text-muted leading-relaxed text-sm mb-6">{selectedDomain.overview}</p>
                  
                  <h4 className="text-white font-bold mb-3 border-b border-white/10 pb-2">Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedDomain.tech.map((t, i) => (
                      <span key={i} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-white/80">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-6">
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <div className="text-xs text-muted uppercase tracking-wider mb-1">Team Lead</div>
                    <div className="text-lg font-bold text-white">{selectedDomain.lead}</div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                      <div className="text-3xl font-black mb-1" style={{ color: selectedDomain.color }}>{selectedDomain.members}</div>
                      <div className="text-xs text-muted uppercase tracking-wider">Active Members</div>
                    </div>
                    <div className="bg-white/5 border border-white/10 rounded-xl p-4 text-center">
                      <div className="text-3xl font-black mb-1" style={{ color: selectedDomain.color }}>{selectedDomain.projects}</div>
                      <div className="text-xs text-muted uppercase tracking-wider">Major Projects</div>
                    </div>
                  </div>
                  
                  <button 
                    className="w-full py-4 rounded-xl font-bold text-white shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                    style={{ background: `linear-gradient(to right, ${selectedDomain.color}, ${selectedDomain.color}90)` }}
                  >
                    Apply for {selectedDomain.label} Team
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default OrbitSystem;
