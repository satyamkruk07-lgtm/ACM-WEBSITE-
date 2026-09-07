import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiX, FiCalendar, FiArrowRight } from 'react-icons/fi';
import { UPCOMING_EVENTS } from '../data/events';

const EventPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Show after 5 seconds
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  const handleRegister = () => {
    setIsVisible(false);
    if (UPCOMING_EVENTS[0]?.registrationLink) {
      window.open(UPCOMING_EVENTS[0].registrationLink, '_blank');
    } else {
      navigate('/upcoming-events');
    }
  };

  if (!UPCOMING_EVENTS || UPCOMING_EVENTS.length === 0) return null;
  const event = UPCOMING_EVENTS[0]; // Show the first upcoming event

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 50 }}
          transition={{ duration: 0.5, type: 'spring' }}
          className="fixed bottom-6 right-6 z-[100] w-80 md:w-96 glass-card overflow-hidden shadow-2xl border border-white/20"
        >
          {/* Close button */}
          <button 
            onClick={() => setIsVisible(false)}
            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black/80 transition-colors"
          >
            <FiX />
          </button>
          
          <div className="h-40 w-full relative">
            <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
          </div>
          
          <div className="p-6 relative -mt-6">
            <span className="text-secondary font-mono text-[10px] tracking-widest uppercase block mb-1">Upcoming Event</span>
            <h3 className="text-xl font-heading font-black text-white mb-2">{event.title}</h3>
            
            <div className="flex items-center gap-2 text-muted text-xs mb-4">
              <FiCalendar className="text-primary" />
              <span>{event.displayDate}</span>
            </div>
            
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleRegister}
              className="w-full py-3 bg-gradient-premium rounded-lg font-bold flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(37,99,235,0.4)] text-sm"
            >
              Register Now <FiArrowRight />
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EventPopup;
