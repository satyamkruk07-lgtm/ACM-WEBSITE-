import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EVENTS = [
  { id: 1, title: 'HACKNATION 1.0 2K26', category: 'Competition', image: '/hacknation/DSC04440.JPG' },
  { id: 2, title: 'HACKNATION 1.0 2K26', category: 'Learning', image: '/hacknation/DSC04481.JPG' },
  { id: 3, title: 'HACKNATION 1.0 2K26', category: 'Workshop', image: '/hacknation/DSC04484.JPG' },
  { id: 4, title: 'HACKNATION 1.0 2K26', category: 'Talk', image: '/hacknation/DSC04492.JPG' },
  { id: 5, title: 'HACKNATION 1.0 2K26', category: 'Community', image: '/hacknation/DSC04607.JPG' },
  { id: 6, title: 'HACKNATION 1.0 2K26', category: 'Mentorship', image: '/hacknation/DSC04664.JPG' },
  { id: 7, title: 'HACKNATION 1.0 2K26', category: 'Project Demo', image: '/hacknation/DSC04753.JPG' },
  { id: 8, title: 'HACKNATION 1.0 2K26', category: 'Prize Distribution', image: '/hacknation/DSC04727.JPG' },
  { id: 9, title: 'HACKNATION 1.0 2K26', category: 'Opening Ceremony', image: '/hacknation/DSC04530.JPG' },
  { id: 10, title: 'HACKNATION 1.0 2K26', category: 'Closing Ceremony', image: '/hacknation/DSC04722.JPG' },
];

const EventGallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % EVENTS.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-32 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Gallery</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Recent <span className="text-gradient">Events</span></h2>
        </motion.div>

        <div className="relative w-full max-w-5xl mx-auto h-[500px] md:h-[600px] rounded-3xl overflow-hidden glass-card group">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
              className="absolute inset-0"
            >
              <img 
                src={EVENTS[currentIndex].image} 
                alt={EVENTS[currentIndex].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent opacity-80" />
              
              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
                <motion.span 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-secondary text-sm md:text-base font-semibold tracking-wider uppercase mb-3 block"
                >
                  {EVENTS[currentIndex].category}
                </motion.span>
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-3xl md:text-5xl font-heading font-bold text-white"
                >
                  {EVENTS[currentIndex].title}
                </motion.h3>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Dots */}
          <div className="absolute bottom-6 right-6 flex gap-2 z-20">
            {EVENTS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                  currentIndex === idx ? 'bg-primary w-8' : 'bg-white/30 hover:bg-white/50'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventGallery;
