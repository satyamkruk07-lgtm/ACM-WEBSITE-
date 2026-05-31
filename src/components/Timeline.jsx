import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const MILESTONES = [
  { year: '2022', title: 'Chapter Established', description: 'The foundation of ACM chapter with a vision to build a strong tech community.' },
  { year: '2023', title: '100+ Members', description: 'Crossed the 100 members milestone, hosting weekly tech sessions and workshops.' },
  { year: '2024', title: 'National Hackathons', description: 'Organized and participated in major national level hackathons, winning multiple accolades.' },
  { year: '2025', title: 'Research & Innovation', description: 'Established dedicated research groups focusing on AI, Web3, and Systems.' },
  { year: '2026', title: 'Industry Collaborations', description: 'Partnered with top tier tech companies for internships, mentorships, and live projects.' },
];

const Timeline = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-32 relative">
      <div className="container mx-auto px-6 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Our History</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold">The <span className="text-gradient">Journey</span></h2>
        </motion.div>

        <div className="relative">
          {/* Main Timeline Line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2" />
          
          {/* Animated Draw Line */}
          <motion.div 
            className="absolute left-8 md:left-1/2 top-0 w-[2px] bg-gradient-premium -translate-x-1/2 origin-top"
            style={{ height: lineHeight }}
          />

          {/* Milestones */}
          <div className="flex flex-col gap-24">
            {MILESTONES.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={milestone.year} className={`relative flex items-center ${isEven ? 'md:flex-row-reverse' : 'md:flex-row'} pl-20 md:pl-0`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-background border-2 border-secondary -translate-x-1/2 z-10" />
                  
                  {/* Glowing Dot on scroll */}
                  <motion.div 
                    className="absolute left-8 md:left-1/2 w-4 h-4 rounded-full bg-secondary -translate-x-1/2 z-10 blur-sm"
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1.5 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.5 }}
                  />

                  {/* Content Card */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
                    className={`w-full md:w-1/2 ${isEven ? 'md:pl-16' : 'md:pr-16'}`}
                  >
                    <div className="glass-card p-8 group hover:border-secondary/50 transition-colors">
                      <div className="text-4xl font-heading font-black text-transparent bg-clip-text bg-white/10 mb-2">
                        {milestone.year}
                      </div>
                      <h3 className="text-xl font-heading font-semibold mb-3 text-white group-hover:text-secondary transition-colors">
                        {milestone.title}
                      </h3>
                      <p className="text-muted">
                        {milestone.description}
                      </p>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
