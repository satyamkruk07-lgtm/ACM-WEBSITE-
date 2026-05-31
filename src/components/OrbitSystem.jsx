import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { FiCode, FiPenTool, FiFileText, FiCpu, FiBriefcase } from 'react-icons/fi';
import { motion } from 'framer-motion';

const DOMAINS = [
  { id: 'tech', label: 'Technical', icon: FiCode, color: '#38BDF8', radius: 140, speed: 15000 },
  { id: 'design', label: 'Design', icon: FiPenTool, color: '#8B5CF6', radius: 220, speed: 20000 },
  { id: 'content', label: 'Content', icon: FiFileText, color: '#EC4899', radius: 300, speed: 25000 },
  { id: 'research', label: 'Research', icon: FiCpu, color: '#10B981', radius: 380, speed: 30000 },
  { id: 'manage', label: 'Management', icon: FiBriefcase, color: '#F59E0B', radius: 460, speed: 35000 },
];

const OrbitSystem = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [hoveredDomain, setHoveredDomain] = useState(null);

  // Canvas for connecting lines
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let animationId;
    
    const drawLines = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      // Draw subtle orbital rings
      DOMAINS.forEach(domain => {
        ctx.beginPath();
        ctx.arc(centerX, centerY, domain.radius, 0, Math.PI * 2);
        ctx.strokeStyle = hoveredDomain === domain.id ? `${domain.color}40` : 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      // Get current positions of nodes to draw lines to center
      const nodes = document.querySelectorAll('.domain-node');
      nodes.forEach((node, index) => {
        const rect = node.getBoundingClientRect();
        const containerRect = canvas.getBoundingClientRect();
        
        const nodeX = rect.left - containerRect.left + rect.width / 2;
        const nodeY = rect.top - containerRect.top + rect.height / 2;

        const domain = DOMAINS[index];
        const isHovered = hoveredDomain === domain.id;

        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.lineTo(nodeX, nodeY);
        
        // Gradient line
        const grad = ctx.createLinearGradient(centerX, centerY, nodeX, nodeY);
        grad.addColorStop(0, 'rgba(37, 99, 235, 0.2)');
        grad.addColorStop(1, isHovered ? domain.color : 'rgba(255, 255, 255, 0.1)');
        
        ctx.strokeStyle = grad;
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();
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

  // Anime.js rotation
  useEffect(() => {
    DOMAINS.forEach((domain, i) => {
      anime({
        targets: `.orbit-path-${i}`,
        rotate: 360,
        duration: domain.speed,
        easing: 'linear',
        loop: true
      });
      
      // Counter-rotate the node to keep it upright
      anime({
        targets: `.orbit-node-${i}`,
        rotate: -360,
        duration: domain.speed,
        easing: 'linear',
        loop: true
      });
    });
  }, []);

  return (
    <section className="py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 relative z-10 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Ecosystem</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Our <span className="text-gradient">Domains</span></h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">A collaborative network of specialized domains working in harmony to drive innovation.</p>
        </motion.div>
      </div>

      <div 
        ref={containerRef} 
        className="relative w-full h-[1000px] flex items-center justify-center max-w-full overflow-hidden"
      >
        <canvas 
          ref={canvasRef} 
          className="absolute inset-0 z-0 pointer-events-none"
        />

        {/* Center Node */}
        <div className="absolute z-20 flex items-center justify-center">
          <div className="relative w-32 h-32 rounded-full glass border-2 border-primary/50 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(37,99,235,0.3)]">
            <div className="font-heading font-black text-3xl">ACM</div>
            <div className="text-xs text-muted tracking-widest mt-1">CORE</div>
            
            {/* Center Pulse */}
            <div className="absolute inset-0 rounded-full border border-primary/30 animate-ping" style={{ animationDuration: '3s' }} />
          </div>
        </div>

        {/* Orbiting Nodes */}
        {DOMAINS.map((domain, index) => {
          const Icon = domain.icon;
          return (
            <div 
              key={domain.id}
              className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 orbit-path-${index}`}
              style={{ width: domain.radius * 2, height: domain.radius * 2 }}
            >
              <div 
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2"
                onMouseEnter={() => setHoveredDomain(domain.id)}
                onMouseLeave={() => setHoveredDomain(null)}
              >
                <div 
                  className={`orbit-node-${index} domain-node w-16 h-16 rounded-full glass border cursor-pointer transition-all duration-300 flex items-center justify-center group`}
                  style={{ 
                    borderColor: hoveredDomain === domain.id ? domain.color : 'rgba(255,255,255,0.1)',
                    boxShadow: hoveredDomain === domain.id ? `0 0 30px ${domain.color}40` : 'none'
                  }}
                >
                  <Icon 
                    className="text-2xl transition-colors duration-300" 
                    style={{ color: hoveredDomain === domain.id ? domain.color : '#94A3B8' }}
                  />
                  
                  {/* Tooltip */}
                  <div 
                    className={`absolute -top-12 whitespace-nowrap px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-300 ${hoveredDomain === domain.id ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}`}
                    style={{ backgroundColor: `${domain.color}20`, color: domain.color, border: `1px solid ${domain.color}40` }}
                  >
                    {domain.label}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default OrbitSystem;
