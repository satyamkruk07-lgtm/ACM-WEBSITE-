import React from 'react';
import { motion } from 'framer-motion';
import { FiEye, FiTarget, FiZap, FiUsers } from 'react-icons/fi';

const VisionMission = () => {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          
          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring" }}
            whileHover={{ y: -10 }}
            className="glass-card p-10 md:p-14 relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary text-3xl mb-8 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_rgba(37,99,235,0.2)]">
                <FiEye />
              </div>
              
              <h3 className="text-3xl font-heading font-bold mb-4 text-white">Our <span className="text-primary">Vision</span></h3>
              <p className="text-muted leading-relaxed text-lg mb-8">
                To be the premier student tech community recognized globally for cultivating future leaders, pioneering advanced technical growth, and fostering an environment where innovation thrives organically.
              </p>

              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-white/90 font-medium">
                  <FiZap className="text-primary" /> Technical Excellence
                </li>
                <li className="flex items-center gap-3 text-white/90 font-medium">
                  <FiUsers className="text-primary" /> Leadership Development
                </li>
              </ul>
            </div>
            
            {/* Animated Border gradient */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-transparent opacity-0 group-hover:opacity-50 blur transition duration-500 -z-10 rounded-2xl" />
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, type: "spring", delay: 0.2 }}
            whileHover={{ y: -10 }}
            className="glass-card p-10 md:p-14 relative group overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary text-3xl mb-8 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_rgba(56,189,248,0.2)]">
                <FiTarget />
              </div>
              
              <h3 className="text-3xl font-heading font-bold mb-4 text-white">Our <span className="text-secondary">Mission</span></h3>
              <p className="text-muted leading-relaxed text-lg mb-8">
                To advance computing as a science and profession by facilitating collaborative learning, organizing impactful technical events, and empowering students to build solutions for real-world challenges.
              </p>

              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-white/90 font-medium">
                  <FiZap className="text-secondary" /> Collaborative Learning
                </li>
                <li className="flex items-center gap-3 text-white/90 font-medium">
                  <FiUsers className="text-secondary" /> Innovation Culture
                </li>
              </ul>
            </div>

            {/* Animated Border gradient */}
            <div className="absolute -inset-0.5 bg-gradient-to-l from-secondary to-transparent opacity-0 group-hover:opacity-50 blur transition duration-500 -z-10 rounded-2xl" />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default VisionMission;
