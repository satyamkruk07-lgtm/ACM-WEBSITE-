import React from 'react';
import { motion } from 'framer-motion';
import { FiAward } from 'react-icons/fi';

const PERFORMERS = [
  { name: 'Sarah J.', achievement: 'Kaggle Grandmaster', badge: 'AI Pro' },
  { name: 'Alex R.', achievement: 'Google Summer of Code', badge: 'Open Source' },
  { name: 'Priya S.', achievement: 'Smart India Hackathon Winner', badge: 'Innovator' },
  { name: 'David C.', achievement: 'ICPC Regional Finalist', badge: 'Algorithmist' },
  { name: 'Emma D.', achievement: 'Awwwards Site of the Day', badge: 'Design Wizard' },
];

const WallOfFame = () => {
  // Duplicate the array for seamless infinite scrolling
  const items = [...PERFORMERS, ...PERFORMERS, ...PERFORMERS];

  return (
    <section className="py-24 relative overflow-hidden bg-transparent border-y border-white/5">
      <div className="absolute top-0 left-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

      <div className="container mx-auto px-6 mb-12 text-center relative z-20">
        <h2 className="text-2xl font-heading font-bold tracking-wider">WALL OF <span className="text-secondary">FAME</span></h2>
      </div>

      <div className="flex group w-full overflow-hidden">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          className="flex flex-nowrap gap-6 w-max group-hover:[animation-play-state:paused]"
        >
          {items.map((performer, i) => (
            <div 
              key={i} 
              className="glass px-8 py-4 rounded-full flex items-center gap-4 shrink-0 border border-white/10 hover:border-secondary/50 transition-colors cursor-default"
            >
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                <FiAward />
              </div>
              <div>
                <h4 className="font-semibold">{performer.name}</h4>
                <p className="text-xs text-muted">{performer.achievement}</p>
              </div>
              <div className="ml-4 px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium border border-secondary/20">
                {performer.badge}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default WallOfFame;
