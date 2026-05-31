import React from 'react';
import { motion } from 'framer-motion';

const WelcomeMessage = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Floating Accent Glow */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[100px] -z-10"
      />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-5xl mx-auto glass-card p-8 md:p-16 relative overflow-hidden"
        >
          {/* Quote Mark Decoration */}
          <div className="absolute top-4 left-8 text-8xl text-white/5 font-heading pointer-events-none">"</div>

          <div className="relative z-10 text-center flex flex-col items-center">
            <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-6 block">Welcome</span>
            
            <h2 className="text-3xl md:text-5xl font-heading font-bold mb-8 leading-tight">
              Empowering the next generation through <span className="text-gradient">innovation</span> and <span className="text-gradient">collaboration</span>.
            </h2>
            
            <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
              We are a dynamic community of tech enthusiasts, developers, and creators. Our chapter is built on the foundation of peer-to-peer learning, where we transform ideas into impactful solutions and cultivate the leaders of tomorrow's technology landscape.
            </p>

            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-gradient-premium rounded-full" />
              <span className="font-heading font-semibold text-white tracking-wider">ACM Student Chapter</span>
              <div className="w-12 h-1 bg-gradient-premium rounded-full" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WelcomeMessage;
