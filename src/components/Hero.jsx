import React, { useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import anime from 'animejs';
import { FiArrowRight, FiArrowDown, FiCalendar, FiCode, FiUsers, FiBox, FiCheckCircle } from 'react-icons/fi';
import { BsTrophy } from 'react-icons/bs';
import { Link } from 'react-router-dom';

const ORBIT_NODES = [
  { icon: '</>', label: 'Technical', angle: 0 },
  { icon: '✎', label: 'Design', angle: 60 },
  { icon: '⚗', label: 'Research', angle: 120 },
  { icon: '📅', label: 'Events', angle: 180 },
  { icon: '🚀', label: 'Innovation', angle: 240 },
  { icon: '📄', label: 'Content', angle: 300 },
];

const Hero = () => {
  const headlineRef = useRef(null);
  const orbitRef = useRef(null);
  const countersRef = useRef([]);

  // Mouse tilt effect for center logo
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [15, -15]);
  const rotateY = useTransform(mouseX, [-300, 300], [-15, 15]);
  const springX = useSpring(rotateX, { stiffness: 100, damping: 30 });
  const springY = useSpring(rotateY, { stiffness: 100, damping: 30 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  useEffect(() => {
    // 1. Text Reveal with Anime.js
    const textWrapper = headlineRef.current;
    if (textWrapper) {
      // Split text into spans for each word
      const words = textWrapper.querySelectorAll('.word');
      
      anime.timeline({ loop: false })
        .add({
          targets: words,
          translateY: [50, 0],
          opacity: [0, 1],
          easing: "easeOutExpo",
          duration: 1200,
          delay: (el, i) => 300 + 400 * i
        });
    }

    // 2. Orbital Motion with Anime.js
    if (orbitRef.current) {
      anime({
        targets: orbitRef.current,
        rotate: '360deg',
        duration: 40000,
        easing: 'linear',
        loop: true
      });
      
      // Counter-rotate the nodes so they stay upright
      const nodes = orbitRef.current.querySelectorAll('.orbit-node');
      anime({
        targets: nodes,
        rotate: '-360deg',
        duration: 40000,
        easing: 'linear',
        loop: true
      });
    }

    // 3. Number Counters with Anime.js
    countersRef.current.forEach((counter) => {
      if (!counter) return;
      const target = parseInt(counter.getAttribute('data-target'), 10);
      anime({
        targets: counter,
        innerHTML: [0, target],
        easing: 'easeOutExpo',
        round: 1,
        duration: 2500,
        delay: 1500
      });
    });

    // 4. Background Particles (Simple DOM animation)
    const particles = document.querySelectorAll('.particle');
    particles.forEach((p) => {
      anime({
        targets: p,
        translateY: () => anime.random(-100, 100),
        translateX: () => anime.random(-100, 100),
        scale: () => anime.random(0.5, 1.5),
        opacity: [0.2, 0.8, 0.2],
        duration: () => anime.random(3000, 8000),
        easing: 'easeInOutSine',
        direction: 'alternate',
        loop: true
      });
    });
  }, []);

  return (
    <section className="relative min-h-screen bg-[#0B1020] overflow-hidden flex flex-col justify-center pt-24 pb-12">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[10%] w-[600px] h-[600px] bg-[#8B5CF6]/10 rounded-full blur-[150px]" />
        
        {/* Particles */}
        {Array.from({ length: 30 }).map((_, i) => (
          <div 
            key={i}
            className="particle absolute w-1 h-1 bg-white rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.5 + 0.1
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 flex-grow flex flex-col justify-center">
        
        {/* 3-ZONE LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-8 xl:gap-12 items-center">
          
          {/* LEFT ZONE: Typography & CTA */}
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left mt-12 lg:mt-0 z-20">
            <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-6 font-semibold tracking-[0.2em] bg-secondary/10 px-4 py-1.5 rounded-full border border-secondary/20 inline-block">
              Welcome to ACM
            </span>
            
            <h1 
              ref={headlineRef}
              className="text-5xl md:text-6xl lg:text-5xl xl:text-6xl font-heading font-black leading-tight mb-6 pb-2"
            >
              <div className="word inline-block opacity-0 translate-y-[50px]">BUILD.</div><br/>
              <div className="word inline-block opacity-0 translate-y-[50px] text-gradient py-1">INNOVATE.</div><br/>
              <div className="word inline-block opacity-0 translate-y-[50px]">LEAD.</div>
            </h1>
            
            <p className="text-muted text-base md:text-lg leading-relaxed mb-10 max-w-lg font-light">
              A community of passionate tech enthusiasts driving innovation, sharing knowledge, and building the future together.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link to="/upcoming-events">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-[#4F46E5] rounded-full font-bold flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(37,99,235,0.4)] hover:shadow-[0_0_40px_rgba(37,99,235,0.6)] transition-shadow border border-white/10 group"
                >
                  Join ACM <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </Link>
              
              <Link to="/past-events">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-md rounded-full font-medium flex items-center justify-center gap-2 border border-white/10 hover:bg-white/10 transition-colors"
                >
                  Explore Events <FiCheckCircle className="text-secondary" />
                </motion.button>
              </Link>
            </div>
          </div>

          {/* CENTER ZONE: Interactive Ecosystem */}
          <div className="order-first lg:order-none flex justify-center items-center h-[350px] lg:h-[500px] relative z-10">
            
            {/* Outer Orbit Rings */}
            <div className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px] rounded-full border border-white/10 border-dashed animate-[spin_60s_linear_infinite]" />
            <div className="absolute w-[180px] h-[180px] md:w-[260px] md:h-[260px] rounded-full border border-primary/20 border-dotted animate-[spin_40s_linear_infinite_reverse]" />

            {/* Orbiting Nodes Wrapper */}
            <div ref={orbitRef} className="absolute w-[280px] h-[280px] md:w-[400px] md:h-[400px]">
              {ORBIT_NODES.map((node, i) => {
                const radius = window.innerWidth < 768 ? 140 : 200; // responsive radius
                const rad = (node.angle * Math.PI) / 180;
                const x = radius * Math.cos(rad);
                const y = radius * Math.sin(rad);

                return (
                  <div
                    key={i}
                    className="orbit-node absolute top-1/2 left-1/2 flex flex-col items-center justify-center gap-2 group cursor-pointer"
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
                    }}
                  >
                    <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-[#0B1020] border-2 border-primary/40 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.3)] group-hover:border-secondary group-hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] transition-all duration-300">
                      <span className="text-white text-base md:text-lg font-mono">{node.icon}</span>
                    </div>
                    <span className="text-[10px] md:text-xs font-medium text-white/70 group-hover:text-white transition-colors absolute -bottom-6 whitespace-nowrap bg-background/80 px-2 py-0.5 rounded border border-white/5">
                      {node.label}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Central Logo with 3D Mouse Follow and Rotation */}
            <motion.div 
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                rotateX: springX,
                rotateY: springY,
                transformStyle: 'preserve-3d'
              }}
              className="relative z-10 perspective-1000 w-40 h-40 md:w-56 md:h-56 flex items-center justify-center cursor-pointer"
            >
              {/* Spinning diamond container */}
              <motion.div 
                animate={{ 
                  boxShadow: ['0 0 40px rgba(37,99,235,0.4)', '0 0 80px rgba(56,189,248,0.6)', '0 0 40px rgba(37,99,235,0.4)'],
                  rotate: 360 
                }}
                transition={{ 
                  boxShadow: { duration: 4, repeat: Infinity, ease: "easeInOut" },
                  rotate: { duration: 20, repeat: Infinity, ease: "linear" } 
                }}
                className="w-full h-full relative flex items-center justify-center rounded-2xl bg-primary/5 backdrop-blur-md border border-primary/30"
                style={{ transform: 'translateZ(50px)' }}
              >
                {/* Counter-rotate image so it stays upright while container spins, or let it spin together? The user said "acm ka logo rotate krwao", meaning the logo itself should spin. Let's let the image spin with the container. */}
                <img 
                  src="/logo.png" 
                  alt="Shivalik College ACM Logo" 
                  className="w-24 h-24 md:w-32 md:h-32 object-contain filter drop-shadow-[0_0_20px_rgba(255,255,255,0.2)]"
                />
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT ZONE: Floating Event Cards */}
          <div className="flex flex-col gap-6 w-full max-w-sm mx-auto lg:max-w-none lg:mx-0 z-20">
            {/* Card 1 */}
            <motion.div 
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="glass-card p-6 border-l-4 border-l-[#8B5CF6] hover:border-l-secondary transition-colors group cursor-pointer shadow-[0_0_30px_rgba(139,92,246,0.1)] hover:shadow-[0_0_40px_rgba(139,92,246,0.2)]"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-[#8B5CF6] font-bold mb-1 block">Upcoming Workshop</span>
                  <h3 className="text-xl font-heading font-bold text-white">AI & ML Bootcamp</h3>
                </div>
                <div className="w-10 h-10 rounded-lg bg-[#8B5CF6]/10 flex items-center justify-center text-[#8B5CF6] group-hover:scale-110 transition-transform">
                  <FiBox className="text-xl" />
                </div>
              </div>
              <div className="flex items-center justify-between text-muted text-sm mt-6">
                <span className="flex items-center gap-2"><FiCalendar /> 15 June, 2026</span>
                <FiArrowRight className="text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              animate={{ y: [10, -10, 10] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="glass-card p-6 border-l-4 border-l-primary hover:border-l-secondary transition-colors group cursor-pointer shadow-[0_0_30px_rgba(37,99,235,0.1)] hover:shadow-[0_0_40px_rgba(37,99,235,0.2)]"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="text-[10px] uppercase tracking-wider text-primary font-bold mb-1 block">Hackathon</span>
                  <h3 className="text-xl font-heading font-bold text-white">36 Hours Challenge</h3>
                </div>
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <BsTrophy className="text-xl" />
                </div>
              </div>
              <div className="flex items-center justify-between text-muted text-sm mt-6">
                <span className="flex items-center gap-2"><FiCalendar /> 22 June, 2026</span>
                <FiArrowRight className="text-white opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all duration-300" />
              </div>
            </motion.div>
          </div>

        </div>

        {/* BOTTOM: Live Achievement Stats */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="w-full max-w-6xl mx-auto mt-16 glass p-6 md:p-8 rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] z-20"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-white/10">
            
            <div className="flex items-center gap-4 justify-center md:justify-start md:px-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center text-2xl shadow-[0_0_20px_rgba(37,99,235,0.2)]">
                <FiUsers />
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-heading font-black text-white flex items-center">
                  <span ref={el => countersRef.current[0] = el} data-target="500">0</span>+
                </div>
                <div className="text-xs text-muted uppercase tracking-wider font-medium">Members</div>
              </div>
            </div>

            <div className="flex items-center gap-4 justify-center md:justify-center md:px-6">
              <div className="w-12 h-12 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-2xl shadow-[0_0_20px_rgba(56,189,248,0.2)]">
                <FiCalendar />
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-heading font-black text-white flex items-center">
                  <span ref={el => countersRef.current[1] = el} data-target="50">0</span>+
                </div>
                <div className="text-xs text-muted uppercase tracking-wider font-medium">Events</div>
              </div>
            </div>

            <div className="flex items-center gap-4 justify-center md:justify-center md:px-6">
              <div className="w-12 h-12 rounded-full bg-[#8B5CF6]/10 text-[#8B5CF6] flex items-center justify-center text-2xl shadow-[0_0_20px_rgba(139,92,246,0.2)]">
                <BsTrophy />
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-heading font-black text-white flex items-center">
                  <span ref={el => countersRef.current[2] = el} data-target="15">0</span>+
                </div>
                <div className="text-xs text-muted uppercase tracking-wider font-medium">Hackathons</div>
              </div>
            </div>

            <div className="flex items-center gap-4 justify-center md:justify-end md:px-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center text-2xl shadow-[0_0_20px_rgba(244,114,182,0.2)]">
                <FiCode />
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-heading font-black text-white flex items-center">
                  <span ref={el => countersRef.current[3] = el} data-target="100">0</span>+
                </div>
                <div className="text-xs text-muted uppercase tracking-wider font-medium">Projects</div>
              </div>
            </div>

          </div>
        </motion.div>

      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-2 text-muted"
      >
        <span className="text-[10px] uppercase tracking-widest">Explore ACM</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <FiArrowDown className="text-primary text-xl" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Hero;
