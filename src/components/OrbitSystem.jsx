import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiCode, FiPenTool, FiFileText, FiCpu } from 'react-icons/fi';
import { BsRocket } from 'react-icons/bs';
import { CHAPTER_DOMAINS } from '../data/team';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const DOMAIN_ICONS = {
  tech: FiCode,
  research: FiCpu,
  design: FiPenTool,
  content: FiFileText,
  innovation: BsRocket,
};

const OrbitSystem = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const [hoveredDomain, setHoveredDomain] = useState(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let animationId;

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

    const spawnParticle = () => {
      const activeDomain = hoveredDomain
        ? CHAPTER_DOMAINS.find((d) => d.id === hoveredDomain)
        : CHAPTER_DOMAINS[Math.floor(Math.random() * CHAPTER_DOMAINS.length)];
      if (!activeDomain) return;

      const nodeEl = document.getElementById(`domain-${activeDomain.id}`);
      if (!nodeEl) return;

      const rect = nodeEl.getBoundingClientRect();
      const containerRect = canvas.getBoundingClientRect();
      const targetX = rect.left - containerRect.left + rect.width / 2;
      const targetY = rect.top - containerRect.top + rect.height / 2;

      const fromCore = Math.random() > 0.5;

      particles.push({
        x: fromCore ? centerX : targetX,
        y: fromCore ? centerY : targetY,
        startX: fromCore ? centerX : targetX,
        startY: fromCore ? centerY : targetY,
        targetX: fromCore ? targetX : centerX,
        targetY: fromCore ? targetY : centerY,
        progress: 0,
        speed: hoveredDomain === activeDomain.id ? 0.02 : 0.005 + Math.random() * 0.005,
        color: activeDomain.color,
        size: hoveredDomain === activeDomain.id ? 3 : 1.5,
        domainId: activeDomain.id,
      });
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (Math.random() < (hoveredDomain ? 0.25 : 0.08)) {
        spawnParticle();
      }

      CHAPTER_DOMAINS.forEach((domain) => {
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
        grad.addColorStop(0, isHovered ? `${domain.color}80` : 'rgba(255,255,255,0.06)');
        grad.addColorStop(1, isHovered ? domain.color : 'rgba(255,255,255,0.06)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = isHovered ? 2 : 1;
        ctx.stroke();
      });

      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.progress += p.speed;

        if (p.progress >= 1) {
          particles.splice(i, 1);
          continue;
        }

        p.x = p.startX + (p.targetX - p.startX) * p.progress;
        p.y = p.startY + (p.targetY - p.startY) * p.progress;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationId);
    };
  }, [hoveredDomain, prefersReducedMotion]);

  return (
    <section
      aria-labelledby="domains-heading"
      className="py-24 md:py-32 flex flex-col justify-center items-center bg-transparent overflow-hidden"
    >
      <div className="container mx-auto px-6 relative z-10 text-center mb-12 lg:mb-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full border border-primary/30 bg-primary/10 text-secondary text-xs font-mono tracking-widest uppercase mb-4">
            Chapter Focus Areas
          </span>
          <h2
            id="domains-heading"
            className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white"
          >
            Our <span className="text-gradient">Domains</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Five collaborative pillars powering technical learning, research, design, storytelling and innovation across ACM Shivalik.
          </p>
        </motion.div>
      </div>

      {/* Mobile & Tablet Clean Responsive Grid (< lg) */}
      <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:hidden">
        {CHAPTER_DOMAINS.map((domain) => {
          const Icon = DOMAIN_ICONS[domain.id] || FiCode;
          return (
            <div
              key={domain.id}
              className="glass-card p-6 border border-white/10 flex flex-col gap-3"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10 bg-black/40">
                  <Icon className="text-xl" style={{ color: domain.color }} />
                </div>
                <div>
                  <h3 className="text-lg font-heading font-bold text-white">{domain.label}</h3>
                  <p className="text-[11px] font-mono uppercase tracking-wider text-secondary">
                    {domain.focusTag}
                  </p>
                </div>
              </div>
              <p className="text-sm text-muted leading-relaxed">{domain.overview}</p>
            </div>
          );
        })}
      </div>

      {/* Desktop Hologram Network (lg+) */}
      <div
        ref={containerRef}
        className="hidden lg:flex relative w-full max-w-[1160px] h-[680px] items-center justify-center z-10"
      >
        <canvas
          ref={canvasRef}
          className="absolute inset-0 z-0 pointer-events-none w-full h-full"
        />

        {/* ACM Core Hub */}
        <div className="absolute z-20 flex items-center justify-center pointer-events-none">
          <div className="relative w-44 h-44 rounded-full bg-[#050811]/90 backdrop-blur-2xl border border-white/15 flex flex-col items-center justify-center shadow-[0_0_50px_rgba(37,99,235,0.28)] z-10">
            <div className="absolute inset-2 rounded-full border border-white/10 border-dashed" />
            <div className="absolute inset-5 rounded-full border border-primary/25 border-dotted" />
            <span className="font-heading font-black text-4xl text-white">ACM</span>
            <span className="text-secondary text-[10px] font-mono tracking-[0.35em] mt-2 uppercase font-bold">
              Shivalik
            </span>
          </div>
        </div>

        {/* 5 Domain Cards */}
        <div className="absolute inset-0 z-30">
          {CHAPTER_DOMAINS.map((domain) => {
            const Icon = DOMAIN_ICONS[domain.id] || FiCode;
            const radius = 290;
            const radian = (domain.angle * Math.PI) / 180;
            const x = Math.cos(radian) * radius;
            const y = Math.sin(radian) * radius;
            const isHovered = hoveredDomain === domain.id;
            const isAnyHovered = hoveredDomain !== null;

            return (
              <div
                key={domain.id}
                className="absolute top-1/2 left-1/2"
                style={{
                  transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
                }}
              >
                <motion.div
                  id={`domain-${domain.id}`}
                  animate={{
                    scale: isHovered ? 1.04 : isAnyHovered ? 0.97 : 1,
                    opacity: isAnyHovered && !isHovered ? 0.55 : 1,
                  }}
                  transition={{ duration: 0.25 }}
                  onMouseEnter={() => setHoveredDomain(domain.id)}
                  onMouseLeave={() => setHoveredDomain(null)}
                  onFocus={() => setHoveredDomain(domain.id)}
                  onBlur={() => setHoveredDomain(null)}
                  tabIndex={0}
                  className="relative flex flex-col p-5 w-[250px] rounded-2xl bg-[#0B1020]/80 backdrop-blur-xl border border-white/15 cursor-pointer overflow-hidden transition-colors focus-visible:outline-2 focus-visible:outline-secondary"
                  style={{
                    borderColor: isHovered ? `${domain.color}90` : 'rgba(255,255,255,0.12)',
                  }}
                >
                  <div className="flex items-center gap-3.5 relative z-10">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center border border-white/10 bg-black/40 shrink-0">
                      <Icon className="text-xl" style={{ color: domain.color }} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-lg font-heading font-bold text-white truncate">
                        {domain.label}
                      </h3>
                      <div className="text-[10px] uppercase tracking-wider text-muted font-mono truncate">
                        {domain.focusLabel}
                      </div>
                    </div>
                  </div>

                  <AnimatePresence>
                    {isHovered && (
                      <motion.div
                        initial={{ height: 0, opacity: 0, marginTop: 0 }}
                        animate={{ height: 'auto', opacity: 1, marginTop: 12 }}
                        exit={{ height: 0, opacity: 0, marginTop: 0 }}
                        className="relative z-10 overflow-hidden"
                      >
                        <p className="text-xs text-white/85 leading-relaxed">{domain.overview}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OrbitSystem;
