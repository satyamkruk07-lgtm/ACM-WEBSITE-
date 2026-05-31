import React, { useEffect, useRef, useState } from 'react';
import anime from 'animejs';
import { motion } from 'framer-motion';

const STATS = [
  { label: 'Members', value: 500, suffix: '+' },
  { label: 'Events', value: 50, suffix: '+' },
  { label: 'Hackathons', value: 15, suffix: '+' },
  { label: 'Projects', value: 100, suffix: '+' },
];

const Statistics = () => {
  const [hasAnimated, setHasAnimated] = useState(false);
  const containerRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const [entry] = entries;
      if (entry.isIntersecting && !hasAnimated) {
        setHasAnimated(true);
        
        const targets = document.querySelectorAll('.stat-number');
        targets.forEach((target, i) => {
          anime({
            targets: target,
            innerHTML: [0, STATS[i].value],
            easing: 'easeOutExpo',
            round: 1,
            duration: 2500,
            delay: i * 200
          });
        });
      }
    }, { threshold: 0.5 });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [hasAnimated]);

  return (
    <section ref={containerRef} className="py-20 relative z-20 border-y border-white/5 bg-white/[0.02]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x divide-white/5">
          {STATS.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center px-4"
            >
              <div className="flex items-center justify-center font-heading font-black text-5xl md:text-6xl mb-2 text-gradient">
                <span className="stat-number">0</span>
                <span>{stat.suffix}</span>
              </div>
              <div className="text-muted font-medium tracking-wide uppercase text-sm">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
