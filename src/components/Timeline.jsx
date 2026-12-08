import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiAward,
  FiCalendar,
  FiClock,
  FiFlag,
  FiLayers,
} from 'react-icons/fi';
import { JOURNEY_SECTION_META, getHydratedJourneyMilestones } from '../data/journey';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const Timeline = () => {
  const containerRef = useRef(null);
  const cardRefs = useRef({});
  const prefersReducedMotion = usePrefersReducedMotion();
  const milestones = getHydratedJourneyMilestones();
  const [selectedId, setSelectedId] = useState(milestones[0]?.id || 'february-2026');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  const handleSelectMilestone = (id) => {
    setSelectedId(id);
    const el = cardRefs.current[id];
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <section
      id="our-journey"
      ref={containerRef}
      aria-labelledby="our-journey-heading"
      className="py-24 md:py-32 relative scroll-mt-24"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-secondary/30 bg-secondary/10 text-secondary font-mono tracking-widest text-xs uppercase mb-4">
            <FiFlag className="text-sm" />
            Est. {JOURNEY_SECTION_META.establishedLabel} • {JOURNEY_SECTION_META.periodCovered}
          </span>
          <h2
            id="our-journey-heading"
            className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white"
          >
            Our <span className="text-gradient">Journey</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            {JOURNEY_SECTION_META.tagline}
          </p>
        </motion.div>

        {/* Establishment Highlight Banner */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto mb-12 glass-card p-5 md:p-6 border border-primary/30 bg-gradient-to-r from-primary/10 via-[#0B1020]/80 to-secondary/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-secondary shrink-0">
              <FiAward className="text-xl" />
            </div>
            <div>
              <p className="text-xs font-mono uppercase tracking-widest text-secondary">
                Official Chapter Establishment
              </p>
              <p className="text-base md:text-lg font-heading font-semibold text-white">
                ACM Shivalik Student Chapter Founded in February 2026
              </p>
            </div>
          </div>
          <span className="px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider bg-white/5 border border-white/15 text-white/90 shrink-0">
            5 Official Milestones
          </span>
        </motion.div>

        {/* Interactive Milestone Navigator */}
        <div
          role="tablist"
          aria-label="Timeline milestones from February 2026 to November 2026"
          className="flex flex-wrap justify-center gap-2.5 md:gap-3 mb-16 max-w-4xl mx-auto"
        >
          {milestones.map((item) => {
            const isSelected = selectedId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelectMilestone(item.id)}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium transition-all border focus-visible:outline-2 focus-visible:outline-secondary cursor-pointer ${
                  isSelected
                    ? 'bg-primary text-white border-primary shadow-[0_0_20px_rgba(37,99,235,0.35)]'
                    : 'glass text-muted border-white/10 hover:text-white hover:border-white/25'
                }`}
              >
                {item.monthShort}
              </button>
            );
          })}
        </div>

        {/* Interactive Vertical Timeline */}
        <div className="relative max-w-5xl mx-auto">
          {/* Base Vertical Track */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2"
          />

          {/* Scroll Progress Track */}
          <motion.div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 w-[2px] bg-gradient-premium -translate-x-1/2 origin-top"
            style={{ height: prefersReducedMotion ? '100%' : lineHeight }}
          />

          <div className="flex flex-col gap-12 md:gap-16">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              const isSelected = selectedId === milestone.id;

              return (
                <article
                  key={milestone.id}
                  ref={(el) => {
                    cardRefs.current[milestone.id] = el;
                  }}
                  onClick={() => setSelectedId(milestone.id)}
                  className={`relative flex items-start ${
                    isEven ? 'md:flex-row' : 'md:flex-row-reverse'
                  } pl-14 md:pl-0`}
                >
                  {/* Node Marker */}
                  <div
                    aria-hidden="true"
                    className={`absolute left-5 md:left-1/2 top-7 -translate-x-1/2 z-10 w-4 h-4 rounded-full border-2 transition-all duration-300 ${
                      milestone.isEstablishment
                        ? 'bg-primary border-white scale-125 shadow-[0_0_16px_rgba(37,99,235,0.8)]'
                        : isSelected
                        ? 'bg-secondary border-white scale-115 shadow-[0_0_14px_rgba(56,189,248,0.7)]'
                        : 'bg-background border-secondary'
                    }`}
                  />

                  {/* Spacer on desktop alternating column */}
                  <div className="hidden md:block md:w-1/2" />

                  {/* Milestone Card */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5, delay: 0.05 }}
                    className={`w-full md:w-1/2 ${
                      isEven ? 'md:pl-12' : 'md:pr-12'
                    }`}
                  >
                    <div
                      className={`glass-card p-6 md:p-8 transition-all duration-300 border ${
                        milestone.isEstablishment
                          ? 'border-primary/45 bg-gradient-to-br from-primary/10 to-white/[0.03]'
                          : isSelected
                          ? 'border-secondary/50 bg-white/[0.06]'
                          : 'border-white/10 hover:border-white/25'
                      }`}
                    >
                      {/* Top Metadata Row */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-secondary bg-secondary/10 border border-secondary/25 px-3 py-1 rounded-full">
                          <FiCalendar className="text-xs" />
                          {milestone.periodLabel}
                        </span>

                        {milestone.highlightBadge && (
                          <span
                            className={`text-[11px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                              milestone.isEstablishment
                                ? 'bg-primary/20 text-white border-primary/40'
                                : 'bg-white/5 text-muted border-white/10'
                            }`}
                          >
                            {milestone.highlightBadge}
                          </span>
                        )}
                      </div>

                      {/* Milestone Title */}
                      <h3 className="text-xl md:text-2xl font-heading font-bold text-white mb-3">
                        {milestone.milestone}
                      </h3>

                      {/* Continuous 3-Month Bar for June–August Workshop Series */}
                      {milestone.isContinuousSeries && milestone.monthsCovered && (
                        <div className="mb-4 p-3 rounded-xl bg-white/[0.04] border border-white/10">
                          <div className="flex items-center gap-2 text-xs font-mono text-secondary mb-2">
                            <FiClock />
                            <span>Continuous Three-Month Workshop Series</span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5 text-center">
                            {milestone.monthsCovered.map((monthName) => (
                              <div
                                key={monthName}
                                className="py-1 px-2 rounded-md bg-primary/15 border border-primary/25 text-xs font-medium text-white/90"
                              >
                                {monthName}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Associated Event Pill (Feb 2026) */}
                      {milestone.isEstablishment && milestone.associatedEvent && (
                        <div className="mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs text-white/90">
                          <FiLayers className="text-secondary" />
                          <span>
                            Associated Event:{' '}
                            <strong className="text-white font-semibold">
                              {milestone.associatedEvent}
                            </strong>
                          </span>
                        </div>
                      )}

                      {/* Description */}
                      <p className="text-muted text-sm md:text-base leading-relaxed mb-4">
                        {milestone.description}
                      </p>

                      {/* Official Theme (HackNation 1.0) */}
                      {milestone.officialTheme && (
                        <div className="mb-5 px-4 py-3 rounded-xl bg-primary/10 border border-primary/25">
                          <p className="text-[11px] font-mono uppercase tracking-widest text-secondary mb-1">
                            Official Theme
                          </p>
                          <p className="text-sm font-medium text-white italic">
                            &ldquo;{milestone.officialTheme}&rdquo;
                          </p>
                        </div>
                      )}

                      {/* Verified Photograph Preview when available */}
                      {milestone.previewImage && (
                        <div className="mb-5 rounded-xl overflow-hidden border border-white/10 bg-black/40 aspect-[16/9] relative group">
                          <img
                            src={milestone.previewImage.src}
                            alt={milestone.previewImage.alt}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between gap-2 text-xs text-white/90">
                            <span className="truncate">{milestone.previewImage.caption}</span>
                            {milestone.photoCount > 1 && (
                              <span className="shrink-0 px-2 py-0.5 rounded bg-black/60 border border-white/15 font-mono text-[11px]">
                                {milestone.photoCount} Photos
                              </span>
                            )}
                          </div>
                        </div>
                      )}

                      {/* Link to Event Detail */}
                      <Link
                        to={`/events/${milestone.eventId}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-white transition-colors group"
                      >
                        <span>Explore Event Details</span>
                        <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
                      </Link>
                    </div>
                  </motion.div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
