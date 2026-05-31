import React, { useEffect, useRef, Suspense, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF, OrbitControls, Float, Center, Environment, useAnimations, ContactShadows } from '@react-three/drei';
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

import { Html } from '@react-three/drei';
import * as THREE from 'three';

function RobotModel() {
  const { scene } = useGLTF('/feltronic.glb');
  const groupRef = useRef();
  const [sequence, setSequence] = useState('walking');
  
  useEffect(() => {
    // Walk in for 3.5 seconds, show logo for 7.5 seconds, then go normal
    const walkTimer = setTimeout(() => {
      setSequence('logo');
      const logoTimer = setTimeout(() => {
        setSequence('normal');
      }, 7500);
      return () => clearTimeout(logoTimer);
    }, 3500);
    return () => clearTimeout(walkTimer);
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    
    if (sequence === 'walking') {
      // Slide in smoothly over ~3.5 seconds
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, 0, 0.025);
      // Bob up and down simulating a futuristic walk/hover
      groupRef.current.position.y = -3.2 + Math.abs(Math.sin(state.clock.elapsedTime * 8)) * 0.3;
      // Slight rotation wobble
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 8) * 0.1;
    } else {
      // Settle into center and normal orientation
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, 0, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.1);
      
      // Gentle floating idle animation
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, -3.2 + Math.sin(state.clock.elapsedTime * 2) * 0.1, 0.1);
    }
  });

  return (
    <group ref={groupRef} position={[10, -3.2, 0]}>
      <primitive object={scene} scale={1.0} />
      
      {/* Holographic Face Screen Override */}
      {sequence === 'logo' && (
        <Html position={[0, 1.8, 1.0]} transform center>
          <div className="bg-[#0B1020]/90 backdrop-blur-md border border-[#00D4FF] rounded-xl px-4 py-3 shadow-[0_0_30px_rgba(0,212,255,0.8)] flex flex-col items-center justify-center pointer-events-none w-48 text-center">
            <span className="text-[#00D4FF] font-black text-xl tracking-wide font-heading drop-shadow-[0_0_10px_#00D4FF] leading-tight">
              ACM STUDENT<br/>CHAPTER<br/>SHIVALIK
            </span>
          </div>
        </Html>
      )}
    </group>
  );
}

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
      {/* Modern 3D Tech Background (Aurora + Dot Matrix) */}
      <div className="absolute inset-0 z-0 bg-[#020617] overflow-hidden">
        {/* Animated Aurora Glows (Darkened by 40%) */}
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] bg-primary/10 rounded-full blur-[130px] mix-blend-screen pointer-events-none" 
        />
        <motion.div 
          animate={{ scale: [1, 1.4, 1], rotate: [0, -90, 0] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute top-[30%] -right-[10%] w-[50vw] h-[50vw] bg-[#8B5CF6]/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none" 
        />
        <motion.div 
          animate={{ y: [0, -50, 0], opacity: [0.15, 0.35, 0.15] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-[20%] left-[20%] w-[70vw] h-[40vw] bg-secondary/10 rounded-full blur-[140px] mix-blend-screen pointer-events-none" 
        />
        
        {/* Modern Micro Dot Matrix Overlay (Premium Apple/Linear style) */}
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
        
        {/* Glowing Vignette Edge (Deepened) */}
        <div className="absolute inset-0 shadow-[inset_0_0_300px_rgba(2,6,23,1)] pointer-events-none" />

        {/* 3D Floating Tech Particles */}
        {Array.from({ length: 30 }).map((_, i) => (
          <div 
            key={i}
            className="particle absolute bg-white rounded-full pointer-events-none"
            style={{
              width: Math.random() > 0.8 ? '3px' : '1px',
              height: Math.random() > 0.8 ? '3px' : '1px',
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              boxShadow: Math.random() > 0.8 ? '0 0 10px 2px rgba(56, 189, 248, 0.8)' : 'none',
              opacity: Math.random() * 0.5 + 0.1
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-6 relative z-10 flex-grow flex flex-col justify-center">
        
        {/* 3-ZONE LAYOUT */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-12 xl:gap-4 items-center">
          
          {/* LEFT ZONE: Typography & CTA */}
          <div className="xl:col-span-4 order-2 xl:order-1 flex flex-col items-center xl:items-start text-center xl:text-left mt-12 xl:mt-0">
            <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-6 font-semibold tracking-[0.2em] bg-secondary/10 px-4 py-1.5 rounded-full border border-secondary/20 inline-block">
              Welcome to ACM
            </span>
            
            <motion.h1 
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: 0.3, delayChildren: 0.5 }
                }
              }}
              className="text-5xl md:text-7xl lg:text-6xl xl:text-7xl font-heading font-black leading-[1.1] mb-6 pb-4"
            >
              <motion.div variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} className="inline-block">BUILD.</motion.div><br/>
              <motion.div variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} className="inline-block text-primary">INNOVATE.</motion.div><br/>
              <motion.div variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } }} className="inline-block">LEAD.</motion.div>
            </motion.h1>
            
            <p className="text-muted text-lg md:text-xl leading-relaxed mb-10 max-w-lg font-light">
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
          <div className="xl:col-span-4 order-1 xl:order-2 flex justify-center items-center h-[400px] xl:h-[600px] relative mt-10 xl:mt-0">
            
            {/* Outer Orbit Rings */}
            <div className="absolute w-[320px] h-[320px] md:w-[450px] md:h-[450px] xl:w-[450px] xl:h-[450px] rounded-full border border-white/10 border-dashed animate-[spin_60s_linear_infinite]" />
            <div className="absolute w-[220px] h-[220px] md:w-[300px] md:h-[300px] xl:w-[300px] xl:h-[300px] rounded-full border border-primary/20 border-dotted animate-[spin_40s_linear_infinite_reverse]" />

            {/* Orbiting Nodes Wrapper */}
            <div ref={orbitRef} className="absolute w-[320px] h-[320px] md:w-[450px] md:h-[450px] xl:w-[450px] xl:h-[450px]">
              {ORBIT_NODES.map((node, i) => {
                return (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2 w-0 h-0"
                    style={{ transform: `rotate(${node.angle}deg)` }}
                  >
                    <div 
                      className="orbit-node flex flex-col items-center justify-center gap-2 group cursor-pointer absolute -top-[160px] md:-top-[225px] -left-6"
                      style={{ transform: `rotate(-${node.angle}deg)` }}
                    >
                      <div className="w-12 h-12 rounded-full bg-[#0B1020] border-2 border-primary/40 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.3)] group-hover:border-secondary group-hover:shadow-[0_0_30px_rgba(56,189,248,0.6)] transition-all duration-300">
                        <span className="text-white text-lg font-mono">{node.icon}</span>
                      </div>
                      <span className="text-xs font-medium text-white/70 group-hover:text-white transition-colors absolute -bottom-6 whitespace-nowrap bg-background/80 px-2 py-0.5 rounded border border-white/5">
                        {node.label}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Central Robot with Platform */}
            <div className="relative z-10 perspective-1000 w-[280px] h-[350px] md:w-[350px] md:h-[450px] flex flex-col items-center justify-end mt-10 md:mt-0 pointer-events-none">
              
              {/* 3D Robot Canvas */}
              <div className="w-full h-full absolute top-0 left-0 z-20 cursor-grab active:cursor-grabbing pointer-events-auto">
                <Canvas camera={{ position: [0, 0, 15], fov: 45 }} shadows>
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" castShadow />
                  <pointLight position={[-10, -10, 10]} color="#00D4FF" intensity={2} distance={100} />
                  <spotLight position={[0, 20, 10]} angle={0.8} penumbra={1} intensity={2.5} color="#2563EB" />
                  <Environment preset="city" />
                  
                  <Suspense fallback={null}>
                    <Float speed={2} rotationIntensity={0.2} floatIntensity={1.5}>
                      <RobotModel />
                    </Float>
                    <ContactShadows position={[0, -4, 0]} opacity={0.6} scale={20} blur={2} far={4} />
                  </Suspense>

                  <OrbitControls 
                    enableZoom={false} 
                    enablePan={false}
                    minPolarAngle={Math.PI / 2.5}
                    maxPolarAngle={Math.PI / 2}
                  />
                </Canvas>
              </div>

              {/* Holographic Platform */}
              <div className="relative w-[250px] md:w-[350px] h-[60px] md:h-[80px] perspective-1000 mb-4 z-10">
                <div className="absolute inset-0 bg-primary/20 rounded-[100%] blur-[20px] animate-pulse" />
                
                {/* Rotating Energy Circles */}
                <div className="absolute inset-0 border-2 border-primary/50 rounded-[100%] animate-[spin_10s_linear_infinite]" style={{ transform: 'rotateX(75deg)' }} />
                <div className="absolute inset-2 border border-[#00D4FF]/80 border-dashed rounded-[100%] animate-[spin_15s_linear_infinite_reverse]" style={{ transform: 'rotateX(75deg)' }} />
                <div className="absolute inset-4 border-4 border-primary/30 rounded-[100%] animate-[spin_20s_linear_infinite]" style={{ transform: 'rotateX(75deg)' }} />
                
                {/* Central Core */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] md:w-[150px] h-[30px] md:h-[40px] bg-[#00D4FF]/40 rounded-[100%] shadow-[0_0_40px_rgba(0,212,255,0.8)]" style={{ transform: 'rotateX(75deg)' }} />
                
                {/* Holographic Projection Beam (Upward gradient) */}
                <div className="absolute bottom-1/2 left-[10%] w-[80%] h-[200px] bg-gradient-to-t from-[#00D4FF]/30 to-transparent blur-[5px]" style={{ transform: 'rotateX(75deg) translateZ(1px)', clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)' }} />
              </div>
            </div>
          </div>

          {/* RIGHT ZONE: Floating Event Cards */}
          <div className="xl:col-span-4 order-3 flex flex-col gap-6 w-full max-w-sm mx-auto xl:max-w-none xl:mx-0 mt-12 xl:mt-0">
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
