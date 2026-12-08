import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FiX, FiCalendar, FiArrowRight } from 'react-icons/fi';
import { UPCOMING_EVENTS } from '../data/events';

const EventPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const navigate = useNavigate();

  const hasUpcoming = Array.isArray(UPCOMING_EVENTS) && UPCOMING_EVENTS.length > 0;
  const event = hasUpcoming ? UPCOMING_EVENTS[0] : null;

  useEffect(() => {
    if (!hasUpcoming) return undefined;
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [hasUpcoming]);

  if (!event) return null;

  const handleRegister = () => {
    setIsVisible(false);
    if (event.registrationLink) {
      window.open(event.registrationLink, '_blank', 'noopener,noreferrer');
    } else {
      navigate('/upcoming-events');
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.35 }}
          className="fixed bottom-6 right-6 z-[100] w-80 md:w-96 glass-card overflow-hidden shadow-2xl border border-white/20"
        >
          <button
            type="button"
            onClick={() => setIsVisible(false)}
            aria-label="Close upcoming event notice"
            className="absolute top-3 right-3 z-10 w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 transition-colors cursor-pointer"
          >
            <FiX />
          </button>

          {event.image && (
            <div className="h-40 w-full relative">
              <img src={event.image} alt={event.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent" />
            </div>
          )}

          <div className="p-6 relative">
            <span className="text-secondary font-mono text-[10px] tracking-widest uppercase block mb-1">
              Upcoming Event
            </span>
            <h3 className="text-xl font-heading font-black text-white mb-2">{event.title}</h3>

            {event.displayDate && (
              <div className="flex items-center gap-2 text-muted text-xs mb-4">
                <FiCalendar className="text-primary" />
                <span>{event.displayDate}</span>
              </div>
            )}

            <button
              type="button"
              onClick={handleRegister}
              className="w-full py-3 bg-gradient-premium rounded-lg font-bold flex items-center justify-center gap-2 text-sm text-white cursor-pointer"
            >
              <span>Register Now</span>
              <FiArrowRight />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EventPopup;
