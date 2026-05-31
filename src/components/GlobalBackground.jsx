import React, { useMemo, useRef, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Stars, Sparkles, Grid, Float } from '@react-three/drei';
import * as THREE from 'three';

// --- 3D Neural Network Component ---
const NeuralNetwork = () => {
  const groupRef = useRef();

  // Generate 3D nodes and their connection lines statically for extremely high performance
  const { nodes, lineGeometry } = useMemo(() => {
    const nodeCount = 120; // High density network
    const radius = 12; // Spread volume
    const tempNodes = [];
    
    // Generate nodes in a rough spherical volume
    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * radius * 2;
      const y = (Math.random() - 0.5) * radius * 2;
      const z = (Math.random() - 0.5) * radius * 2;
      
      if (Math.sqrt(x*x + y*y + z*z) < radius) {
        tempNodes.push(new THREE.Vector3(x, y, z));
      }
    }

    // Generate physical 3D connection lines between nearby nodes
    const linePoints = [];
    for (let i = 0; i < tempNodes.length; i++) {
      for (let j = i + 1; j < tempNodes.length; j++) {
        const dist = tempNodes[i].distanceTo(tempNodes[j]);
        if (dist < 3.5) { // Connection threshold
          linePoints.push(tempNodes[i], tempNodes[j]);
        }
      }
    }
    
    // Combine all lines into a single BufferGeometry (1 draw call = max performance)
    const geo = new THREE.BufferGeometry().setFromPoints(linePoints);
    return { nodes: tempNodes, lineGeometry: geo };
  }, []);

  // Slowly rotate the entire network in 3D space
  useFrame((state) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();
    groupRef.current.rotation.y = time * 0.05;
    groupRef.current.rotation.z = time * 0.02;
  });

  return (
    <group ref={groupRef}>
      {/* Connecting Traces */}
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#38BDF8" transparent opacity={0.2} />
      </lineSegments>

      {/* Network Nodes */}
      {nodes.map((pos, i) => (
        <mesh key={i} position={pos}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#8B5CF6" emissive="#38BDF8" emissiveIntensity={0.8} />
        </mesh>
      ))}
    </group>
  );
};

// --- Dynamic Mouse Lighting ---
const MouseLight = () => {
  const lightRef = useRef();
  const { viewport } = useThree();
  const mouse = useRef(new THREE.Vector2());

  // Listen globally to the window so pointer-events-none on the wrapper doesn't break tracking
  useEffect(() => {
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  // Smoothly lerp the physical 3D light towards the mouse cursor
  useFrame(() => {
    if (!lightRef.current) return;
    const x = (mouse.current.x * viewport.width) / 2;
    const y = (mouse.current.y * viewport.height) / 2;
    lightRef.current.position.lerp(new THREE.Vector3(x, y, 2), 0.05);
  });

  return <pointLight ref={lightRef} distance={25} intensity={20} color="#EC4899" />;
};

// --- Ambient Aurora Spheres ---
const AuroraLights = () => {
  return (
    <>
      <ambientLight intensity={0.1} />
      
      {/* Massive floating glowing aura (Blue) */}
      <Float speed={1} rotationIntensity={0.5} floatIntensity={2}>
        <pointLight position={[-10, 10, -5]} intensity={30} distance={40} color="#2563EB" />
      </Float>
      
      {/* Massive floating glowing aura (Purple) */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={3}>
        <pointLight position={[10, -5, -5]} intensity={30} distance={40} color="#8B5CF6" />
      </Float>
    </>
  );
};

// --- Main Engine ---
const GlobalBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#020617] pointer-events-none">
      <Canvas 
        camera={{ position: [0, 0, 15], fov: 60 }}
        dpr={[1, 2]} // High DPI support
        gl={{ alpha: false, antialias: true }} 
      >
        <color attach="background" args={['#020617']} />
        
        <AuroraLights />
        <MouseLight />

        {/* Deep Space Background */}
        <Stars radius={50} depth={50} count={4000} factor={4} saturation={1} fade speed={1} />
        
        {/* Floating atmospheric dust */}
        <Sparkles count={300} scale={30} size={3} speed={0.4} opacity={0.3} color="#38BDF8" />
        
        {/* Cyberpunk Circuit Grid Floor (Tilted to horizon) */}
        <Grid 
          position={[0, -10, 0]} 
          args={[100, 100]} 
          cellSize={1.5} 
          cellThickness={1} 
          cellColor="#2563EB" 
          sectionSize={6} 
          sectionThickness={1.5} 
          sectionColor="#8B5CF6" 
          fadeDistance={40} 
          fadeStrength={2} 
        />
        
        <NeuralNetwork />
        
      </Canvas>
    </div>
  );
};

export default GlobalBackground;
