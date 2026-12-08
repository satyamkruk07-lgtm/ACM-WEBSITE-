import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  useGLTF,
  OrbitControls,
  Float,
  Environment,
  ContactShadows,
  Html,
} from '@react-three/drei';
import * as THREE from 'three';
import {
  FiArrowDown,
  FiArrowRight,
  FiCalendar,
  FiCode,
  FiCompass,
  FiLayers,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { CHAPTER_INFO } from '../data/events';
import { getChapterHighlights } from '../data/highlights';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

useGLTF.preload('/feltronic.glb');

const ORBIT_NODES = [
  { icon: '</>', label: 'Technical', angle: 0 },
  { icon: '✎', label: 'Design', angle: 60 },
  { icon: '⚗', label: 'Research', angle: 120 },
  { icon: '📅', label: 'Events', angle: 180 },
  { icon: '🚀', label: 'Innovation', angle: 240 },
  { icon: '📄', label: 'Content', angle: 300 },
];

function RobotModel({ prefersReducedMotion, onLoaded }) {
  const { scene } = useGLTF('/feltronic.glb');
  const groupRef = useRef();
  const [sequence, setSequence] = useState(prefersReducedMotion ? 'logo' : 'walking');

  useEffect(() => {
    onLoaded?.();
  }, [onLoaded]);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const walkTimer = setTimeout(() => {
      setSequence('logo');
    }, 1800);

    return () => clearTimeout(walkTimer);
  }, [prefersReducedMotion]);

  useFrame((state) => {
    if (!groupRef.current) return;

    if (prefersReducedMotion) {
      groupRef.current.position.set(0, -3.2, 0);
      groupRef.current.rotation.z = 0;
      return;
    }

    if (sequence === 'walking') {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, 0, 0.05);
      groupRef.current.position.y = -3.2 + Math.abs(Math.sin(state.clock.elapsedTime * 8)) * 0.25;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 8) * 0.08;
    } else {
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, 0, 0.1);
      groupRef.current.rotation.z = THREE.MathUtils.lerp(groupRef.current.rotation.z, 0, 0.1);
      groupRef.current.position.y = THREE.MathUtils.lerp(
        groupRef.current.position.y,
        -3.2 + Math.sin(state.clock.elapsedTime * 2) * 0.1,
        0.1
      );
    }
  });

  return (
    <group ref={groupRef} position={prefersReducedMotion ? [0, -3.2, 0] : [5, -3.2, 0]}>
      <primitive object={scene} scale={1.0} />

      {sequence === 'logo' && (
        <Html position={[0, 1.8, 1.0]} transform center>
          <div className="bg-[#0B1020]/90 backdrop-blur-md border border-[#00D4FF] rounded-xl px-4 py-3 shadow-[0_0_30px_rgba(0,212,255,0.8)] flex flex-col items-center justify-center pointer-events-none w-48 text-center">
            <span className="text-[#00D4FF] font-black text-xl tracking-wide font-heading drop-shadow-[0_0_10px_#00D4FF] leading-tight">
              ACM STUDENT
              <br />
              CHAPTER
              <br />
              SHIVALIK
            </span>
          </div>
        </Html>
      )}
    </group>
  );
}

const SNAPSHOT_ICONS = {
  established: FiCalendar,
  milestones: FiLayers,
  'workshop-series': FiCode,
  domains: FiCompass,
  achievements: FiLayers,
};

const Hero = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const highlights = getChapterHighlights().slice(0, 4);
  const [modelLoaded, setModelLoaded] = useState(false);
  const handleModelLoaded = useCallback(() => setModelLoaded(true), []);

  const scrollToJourney = () => {
    const el = document.getElementById('our-journey');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative min-h-screen bg-transparent overflow-hidden flex flex-col justify-center pt-28 pb-16"
    >
      <div className="container mx-auto px-6 max-w-7xl relative z-10 flex-grow flex flex-col justify-center">
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 xl:gap-8 items-center">
          {/* LEFT ZONE: Official Branding, Headline & CTAs */}
          <div className="xl:col-span-6 order-2 xl:order-1 flex flex-col items-center xl:items-start text-center xl:text-left">
            <span className="text-secondary font-mono text-xs md:text-sm uppercase mb-5 font-semibold tracking-[0.18em] bg-secondary/10 px-4 py-1.5 rounded-full border border-secondary/25 inline-block">
              ACM Shivalik • Est. {CHAPTER_INFO.establishedLabel}
            </span>

            <motion.h1
              id="hero-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="text-4xl sm:text-5xl lg:text-6xl font-heading font-black leading-[1.12] mb-6 text-white"
            >
              Empowering Minds.{' '}
              <span className="text-gradient">Advancing Computing.</span>{' '}
              Creating Impact.
            </motion.h1>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="text-muted text-base md:text-lg leading-relaxed mb-9 max-w-xl"
            >
              {CHAPTER_INFO.heroSupportingText}
            </motion.p>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <button
                type="button"
                onClick={scrollToJourney}
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-primary to-[#4F46E5] rounded-full font-bold text-white flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(37,99,235,0.35)] hover:shadow-[0_0_32px_rgba(37,99,235,0.5)] transition-all border border-white/10 group cursor-pointer"
              >
                <span>Explore Our Journey</span>
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>

              <Link
                to="/events"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 backdrop-blur-md rounded-full font-semibold text-white flex items-center justify-center gap-2 border border-white/15 hover:bg-white/10 hover:border-secondary/40 transition-colors"
              >
                <span>Discover Events</span>
                <FiCalendar className="text-secondary" />
              </Link>
            </motion.div>
          </div>

          {/* RIGHT ZONE: Interactive 3D Robot & Orbit Ecosystem */}
          <div className="xl:col-span-6 order-1 xl:order-2 flex justify-center items-center h-[380px] md:h-[460px] xl:h-[560px] relative">
            {/* Outer Orbit Rings */}
            <div
              aria-hidden="true"
              className={`absolute w-[300px] h-[300px] md:w-[430px] md:h-[430px] rounded-full border border-white/10 border-dashed ${
                prefersReducedMotion ? '' : 'animate-[spin_60s_linear_infinite]'
              }`}
            />
            <div
              aria-hidden="true"
              className={`absolute w-[210px] h-[210px] md:w-[290px] md:h-[290px] rounded-full border border-primary/25 border-dotted ${
                prefersReducedMotion ? '' : 'animate-[spin_40s_linear_infinite_reverse]'
              }`}
            />

            {/* Orbiting Nodes */}
            <div
              aria-hidden="true"
              className={`absolute w-[300px] h-[300px] md:w-[430px] md:h-[430px] ${
                prefersReducedMotion ? '' : 'animate-[spin_45s_linear_infinite]'
              }`}
            >
              {ORBIT_NODES.map((node) => (
                <div
                  key={node.label}
                  className="absolute top-1/2 left-1/2 w-0 h-0"
                  style={{ transform: `rotate(${node.angle}deg)` }}
                >
                  <div
                    className="absolute -top-[150px] md:-top-[215px] left-0 w-0 h-0 flex items-center justify-center"
                    style={{ transform: `rotate(-${node.angle}deg)` }}
                  >
                    <div
                      className={`relative flex flex-col items-center justify-center ${
                        prefersReducedMotion ? '' : 'animate-[spin_45s_linear_infinite_reverse]'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-full bg-[#0B1020] border-2 border-primary/40 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                        <span className="text-white text-lg font-mono">{node.icon}</span>
                      </div>
                      <span className="absolute top-14 text-[11px] font-medium text-white/85 whitespace-nowrap bg-background/85 px-2.5 py-0.5 rounded border border-white/10">
                        {node.label}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Central 3D Robot with Platform */}
            <div className="relative z-10 perspective-1000 w-[280px] h-[350px] md:w-[350px] md:h-[450px] flex flex-col items-center justify-end mt-10 md:mt-0 pointer-events-none">
              {/* Subtle transparent loader behind canvas while GLB downloads */}
              {!modelLoaded && (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pb-14 pointer-events-none">
                  <div className="w-20 h-20 rounded-full border-2 border-dashed border-secondary/50 animate-[spin_6s_linear_infinite] flex items-center justify-center bg-black/30">
                    <img src="/logo.png" alt="" className="w-10 h-10 object-contain opacity-85" />
                  </div>
                </div>
              )}

              {/* 3D Robot Canvas (always mounted, transparent background) */}
              <div className="w-full h-full absolute top-0 left-0 z-20 cursor-grab active:cursor-grabbing pointer-events-auto">
                <Canvas
                  camera={{ position: [0, 0, 15], fov: 45 }}
                  shadows
                  gl={{ alpha: true, antialias: true }}
                  onCreated={({ gl }) => {
                    gl.setClearColor(0x000000, 0);
                    gl.domElement.addEventListener('webglcontextlost', (e) => {
                      e.preventDefault();
                    });
                  }}
                >
                  <ambientLight intensity={0.8} />
                  <directionalLight position={[5, 10, 5]} intensity={1.5} color="#ffffff" castShadow />
                  <pointLight position={[-10, -10, 10]} color="#00D4FF" intensity={2} distance={100} />
                  <spotLight position={[0, 20, 10]} angle={0.8} penumbra={1} intensity={2.5} color="#2563EB" />

                  <Suspense fallback={null}>
                    <Environment preset="city" />
                    <Float
                      speed={prefersReducedMotion ? 0 : 2}
                      rotationIntensity={prefersReducedMotion ? 0 : 0.2}
                      floatIntensity={prefersReducedMotion ? 0 : 1.5}
                    >
                      <RobotModel
                        prefersReducedMotion={prefersReducedMotion}
                        onLoaded={handleModelLoaded}
                      />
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

              {/* Holographic Platform & Projection Beam */}
              <div
                aria-hidden="true"
                className="relative w-[250px] md:w-[350px] h-[60px] md:h-[80px] perspective-1000 mb-4 z-10"
              >
                <div className="absolute inset-0 bg-primary/20 rounded-[100%] blur-[20px] animate-pulse" />
                <div
                  className={`absolute inset-0 border-2 border-primary/50 rounded-[100%] ${
                    prefersReducedMotion ? '' : 'animate-[spin_10s_linear_infinite]'
                  }`}
                  style={{ transform: 'rotateX(75deg)' }}
                />
                <div
                  className={`absolute inset-2 border border-[#00D4FF]/80 border-dashed rounded-[100%] ${
                    prefersReducedMotion ? '' : 'animate-[spin_15s_linear_infinite_reverse]'
                  }`}
                  style={{ transform: 'rotateX(75deg)' }}
                />
                <div
                  className={`absolute inset-4 border-4 border-primary/30 rounded-[100%] ${
                    prefersReducedMotion ? '' : 'animate-[spin_20s_linear_infinite]'
                  }`}
                  style={{ transform: 'rotateX(75deg)' }}
                />
                <div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] md:w-[150px] h-[30px] md:h-[40px] bg-[#00D4FF]/40 rounded-[100%] shadow-[0_0_40px_rgba(0,212,255,0.8)]"
                  style={{ transform: 'rotateX(75deg)' }}
                />
                <div
                  className="absolute bottom-1/2 left-[10%] w-[80%] h-[200px] bg-gradient-to-t from-[#00D4FF]/30 to-transparent blur-[5px]"
                  style={{
                    transform: 'rotateX(75deg) translateZ(1px)',
                    clipPath: 'polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM: Verified Chapter Highlights Snapshot */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="w-full mt-12 md:mt-16 glass p-5 md:p-7 rounded-2xl border border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.45)] z-20"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4 lg:divide-x divide-white/10">
            {highlights.map((item) => {
              const Icon = SNAPSHOT_ICONS[item.id] || FiLayers;
              return (
                <div key={item.id} className="flex items-center gap-4 lg:px-5">
                  <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/25 text-secondary flex items-center justify-center text-xl shrink-0">
                    <Icon />
                  </div>
                  <div className="min-w-0">
                    <div className="text-lg md:text-xl font-heading font-bold text-white truncate">
                      {item.value}
                    </div>
                    <div className="text-xs text-muted uppercase tracking-wider font-mono truncate">
                      {item.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Scroll Prompt */}
      <div className="mt-10 flex flex-col items-center justify-center gap-2 text-muted z-10">
        <span className="text-[10px] font-mono uppercase tracking-widest">Scroll to Explore</span>
        <FiArrowDown className="text-secondary text-lg" />
      </div>
    </section>
  );
};

export default Hero;
