import { motion } from 'framer-motion';
import { EVENTS } from '../data/events';
import EventCard from '../components/EventCard';
import EventGallery from '../components/EventGallery';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const PastEvents = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const completedEvents = EVENTS.filter((event) => event.status === 'completed');

  usePageMeta(
    'Past Events Archive',
    'Explore completed hackathons, workshops, Shivatech & Startup Conclave, and academic initiatives of ACM Shivalik.'
  );

  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-4 block">
            2026 Archive
          </span>
          <h1 className="text-4xl md:text-6xl font-heading font-black mb-5 text-white">
            Past <span className="text-gradient">Events</span>
          </h1>
          <p className="text-muted max-w-2xl mx-auto text-base md:text-lg">
            A verified chronological record of our hackathons, workshop series, conclave and academic milestones since February 2026.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 mb-24">
          {completedEvents.map((event, index) => (
            <EventCard key={event.id} event={event} index={index} />
          ))}
        </div>

        <EventGallery />
      </div>
    </div>
  );
};

export default PastEvents;
