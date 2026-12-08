import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiCamera, FiMaximize2 } from 'react-icons/fi';
import { ALL_GALLERY_PHOTOS, GALLERY_EVENTS } from '../data/gallery';
import LightboxModal from './LightboxModal';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EventGallery = ({ headingAs = 'h2' }) => {
  const [selectedEventId, setSelectedEventId] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const activeGroup =
    selectedEventId === 'all'
      ? null
      : GALLERY_EVENTS.find((group) => group.eventId === selectedEventId);

  const visiblePhotos =
    selectedEventId === 'all' ? ALL_GALLERY_PHOTOS : activeGroup?.photos || [];

  const HeadingTag = headingAs;

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="py-24 md:py-32 relative overflow-hidden bg-transparent scroll-mt-24"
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
            Event Gallery
          </span>
          <HeadingTag
            id="gallery-heading"
            className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white"
          >
            Moments That <span className="text-gradient">Matter</span>
          </HeadingTag>
          <p className="text-muted max-w-2xl mx-auto text-base md:text-lg">
            A glimpse into our events, collaborations and memories.
          </p>
        </motion.div>

        {/* Event-wise Filter Tabs */}
        <div
          role="tablist"
          aria-label="Organize gallery by event"
          className="flex flex-wrap justify-center gap-2.5 mb-12"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedEventId === 'all'}
            onClick={() => {
              setSelectedEventId('all');
              setLightboxIndex(null);
            }}
            className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
              selectedEventId === 'all'
                ? 'bg-primary text-white border-primary shadow-[0_0_18px_rgba(37,99,235,0.35)]'
                : 'glass text-muted border-white/10 hover:text-white'
            }`}
          >
            All Moments ({ALL_GALLERY_PHOTOS.length})
          </button>

          {GALLERY_EVENTS.map((group) => {
            const active = selectedEventId === group.eventId;
            return (
              <button
                key={group.eventId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedEventId(group.eventId);
                  setLightboxIndex(null);
                }}
                className={`px-4 py-2 rounded-full text-xs md:text-sm font-medium border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
                  active
                    ? 'bg-primary text-white border-primary shadow-[0_0_18px_rgba(37,99,235,0.35)]'
                    : 'glass text-muted border-white/10 hover:text-white'
                }`}
              >
                {group.label} ({group.photos.length})
              </button>
            );
          })}
        </div>

        {/* Gallery Grid OR Editorial Archive Card when photos aren't uploaded yet */}
        {visiblePhotos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePhotos.map((photo, idx) => (
              <motion.figure
                key={`${photo.eventId}-${photo.id}`}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.25) }}
                className="glass-card overflow-hidden border border-white/10 hover:border-secondary/45 transition-all group flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open full preview: ${photo.caption || photo.eventTitle}`}
                  className="relative aspect-[16/10] w-full overflow-hidden bg-black/50 cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-black/70 backdrop-blur-md border border-white/15 text-secondary">
                      {photo.tag || photo.periodLabel}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <FiMaximize2 className="text-xs" />
                    </span>
                  </div>
                </button>

                <figcaption className="p-4 flex flex-col gap-1 flex-grow justify-between">
                  <p className="text-sm text-white/90 font-medium leading-snug">
                    {photo.caption}
                  </p>
                  <div className="flex items-center justify-between pt-2 text-xs text-muted">
                    <span>
                      {photo.eventTitle} • {photo.periodLabel}
                    </span>
                    <Link
                      to={`/events/${photo.eventId}`}
                      className="text-secondary hover:text-white transition-colors font-medium shrink-0 ml-2"
                    >
                      Event &rarr;
                    </Link>
                  </div>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto glass-card p-8 md:p-12 text-center border border-white/15">
            <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-secondary text-2xl mx-auto mb-5">
              <FiCamera />
            </div>
            <span className="text-xs font-mono uppercase tracking-widest text-secondary block mb-2">
              {activeGroup?.periodLabel} • {activeGroup?.category}
            </span>
            <h3 className="text-2xl font-heading font-bold text-white mb-3">
              {activeGroup?.shortTitle} Photo Archive
            </h3>
            <p className="text-muted text-sm md:text-base max-w-xl mx-auto mb-6 leading-relaxed">
              Verified event photographs for {activeGroup?.shortTitle} are currently being curated for the official gallery. Explore the full event overview in the meantime.
            </p>
            {activeGroup && (
              <Link
                to={`/events/${activeGroup.eventId}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary/90 text-white text-sm font-semibold transition-colors"
              >
                <span>Explore {activeGroup.shortTitle}</span>
                <FiArrowRight />
              </Link>
            )}
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <LightboxModal
          photos={visiblePhotos}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </section>
  );
};

export default EventGallery;
