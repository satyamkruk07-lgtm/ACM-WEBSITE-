import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { EVENT_CATEGORIES, EVENTS } from '../data/events';
import EventCard from './EventCard';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EventsSection = ({ showDirectoryLink = true, headingAs = 'h2' }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const prefersReducedMotion = usePrefersReducedMotion();

  const filteredEvents =
    selectedCategory === 'All'
      ? EVENTS
      : EVENTS.filter((event) => event.category === selectedCategory);

  const HeadingTag = headingAs;

  return (
    <section
      id="events"
      aria-labelledby="events-section-heading"
      className="py-24 md:py-32 relative scroll-mt-24"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-4 block">
            Chapter Initiatives • 2026
          </span>
          <HeadingTag
            id="events-section-heading"
            className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white"
          >
            Events &amp; <span className="text-gradient">Activities</span>
          </HeadingTag>
          <p className="text-muted max-w-2xl mx-auto text-base md:text-lg">
            Discover the events, workshops and initiatives that define our chapter.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter events by category"
          className="flex flex-wrap justify-center gap-2.5 mb-12"
        >
          {EVENT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
                  active
                    ? 'bg-primary text-white border-primary shadow-[0_0_18px_rgba(37,99,235,0.35)]'
                    : 'glass text-muted border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Events Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredEvents.map((event, idx) => (
            <EventCard key={event.id} event={event} index={idx} />
          ))}
        </div>

        {showDirectoryLink && (
          <div className="mt-12 text-center">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass border border-white/15 hover:border-secondary/50 text-sm font-semibold text-white hover:text-secondary transition-all"
            >
              <span>View Complete Events Overview</span>
              <FiArrowRight />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default EventsSection;
