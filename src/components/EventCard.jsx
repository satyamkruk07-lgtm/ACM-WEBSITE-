import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCalendar, FiClock, FiImage, FiLayers } from 'react-icons/fi';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EventCard = ({ event, index = 0 }) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const coverImage = event.images?.[0] || null;

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.3) }}
      className="glass-card border border-white/10 hover:border-primary/50 transition-all duration-300 flex flex-col overflow-hidden group h-full"
    >
      {/* Visual Header: Verified Image OR Editorial Architectural Header */}
      <Link
        to={`/events/${event.id}`}
        aria-label={`Explore ${event.title}`}
        className="block relative h-52 overflow-hidden bg-[#070B16] border-b border-white/10 focus-visible:outline-2 focus-visible:outline-secondary"
      >
        {coverImage ? (
          <>
            <img
              src={coverImage.src}
              alt={coverImage.alt}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-[#050811]/30 to-transparent" />
          </>
        ) : (
          <div className="w-full h-full relative flex flex-col justify-between p-6 bg-gradient-to-br from-[#0B132B] via-[#070B16] to-[#111827]">
            {/* Subtle geometric grid */}
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, rgba(56,189,248,0.35) 1px, transparent 0)',
                backgroundSize: '20px 20px',
              }}
            />
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-xs uppercase tracking-widest text-secondary/90">
                ACM Shivalik • 2026
              </span>
              <span className="text-3xl font-heading font-black text-white/15">
                {event.number}
              </span>
            </div>
            <div className="relative z-10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-secondary">
                {event.isContinuousSeries ? <FiClock /> : <FiLayers />}
              </div>
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-muted">
                  {event.category}
                </p>
                <p className="text-sm font-semibold text-white/90">{event.periodLabel}</p>
              </div>
            </div>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 pointer-events-none">
          <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase tracking-wider bg-black/70 backdrop-blur-md border border-white/15 text-white">
            Event {event.number}
          </span>
          {event.images.length > 0 && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-black/70 backdrop-blur-md border border-white/15 text-secondary">
              <FiImage className="text-xs" />
              {event.images.length}
            </span>
          )}
        </div>
      </Link>

      {/* Card Content */}
      <div className="p-6 md:p-7 flex flex-col flex-grow">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono text-secondary bg-secondary/10 border border-secondary/20 px-2.5 py-1 rounded-full">
            <FiCalendar className="text-[11px]" />
            {event.periodLabel}
          </span>
          <span className="text-xs font-medium text-muted bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
            {event.category}
          </span>
        </div>

        <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-3 group-hover:text-secondary transition-colors">
          <Link to={`/events/${event.id}`} className="focus-visible:outline-none">
            {event.title}
          </Link>
        </h3>

        {event.isContinuousSeries && (
          <div className="mb-3 inline-flex items-center gap-1.5 text-xs font-mono text-primary bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-md w-fit">
            <FiClock className="text-xs" />
            <span>3-Month Continuous Series (June – August)</span>
          </div>
        )}

        {event.theme && (
          <p className="text-xs text-secondary/95 italic mb-3 border-l-2 border-primary/60 pl-3">
            &ldquo;{event.theme}&rdquo;
          </p>
        )}

        <p className="text-muted text-sm leading-relaxed mb-6 flex-grow">
          {event.description}
        </p>

        <div className="pt-4 border-t border-white/10 flex items-center justify-between">
          <Link
            to={`/events/${event.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-secondary transition-colors group/link"
          >
            <span>Explore Event</span>
            <FiArrowRight className="text-secondary group-hover/link:translate-x-1 transition-transform" />
          </Link>

          <span className="text-[11px] font-mono uppercase tracking-wider text-muted">
            {event.year}
          </span>
        </div>
      </div>
    </motion.article>
  );
};

export default EventCard;
