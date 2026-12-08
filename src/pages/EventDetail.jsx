import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FiArrowLeft,
  FiArrowRight,
  FiAward,
  FiCalendar,
  FiCheckCircle,
  FiClock,
  FiExternalLink,
  FiLayers,
  FiMapPin,
  FiMaximize2,
  FiTarget,
  FiUsers,
} from 'react-icons/fi';
import { getAdjacentEvents, getEventById } from '../data/events';
import { getAchievementsByEventId } from '../data/achievements';
import AchievementCard from '../components/AchievementCard';
import LightboxModal from '../components/LightboxModal';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const EventDetail = () => {
  const { eventId } = useParams();
  const event = getEventById(eventId);
  const prefersReducedMotion = usePrefersReducedMotion();
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [certificatePreview, setCertificatePreview] = useState(null);

  usePageMeta(
    event ? `${event.title} (${event.periodLabel})` : 'Event Not Found',
    event?.description
  );

  if (!event) {
    return (
      <div className="pt-36 pb-24 min-h-screen flex items-center justify-center">
        <div className="container mx-auto px-6 max-w-2xl text-center">
          <div className="glass-card p-10 md:p-14 border border-white/15">
            <span className="text-xs font-mono uppercase tracking-widest text-secondary block mb-3">
              Event Archive
            </span>
            <h1 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
              Event Record Not Found
            </h1>
            <p className="text-muted mb-8">
              The requested event page could not be located in the ACM Shivalik official archive.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/events"
                className="px-6 py-3 rounded-full bg-primary hover:bg-primary/90 text-white text-sm font-semibold transition-colors"
              >
                Explore All Events
              </Link>
              <Link
                to="/"
                className="px-6 py-3 rounded-full glass border border-white/15 text-white text-sm font-semibold hover:border-white/30 transition-colors"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const { prev, next } = getAdjacentEvents(event.id);
  const relatedAchievements = getAchievementsByEventId(event.id);

  // Only render metadata boxes when verified data actually exists
  const hasVenue = Boolean(event.venue);
  const hasOrganizers = Array.isArray(event.organizers) && event.organizers.length > 0;
  const hasWinners = Array.isArray(event.winners) && event.winners.length > 0;

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs font-mono text-muted">
          <Link to="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link to="/events" className="hover:text-white transition-colors">
            Events
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-secondary truncate">{event.title}</span>
        </nav>

        {/* Event Hero Header */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="glass-card p-7 md:p-11 border border-white/15 mb-10 relative overflow-hidden"
        >
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="px-3 py-1 rounded-full text-xs font-mono uppercase tracking-wider bg-primary/20 border border-primary/40 text-white">
              Event {event.number}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-secondary/15 border border-secondary/30 text-secondary">
              <FiCalendar className="text-xs" />
              {event.periodLabel}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/15 text-white/90">
              <FiLayers className="text-xs text-secondary" />
              {event.category}
            </span>
            {event.isContinuousSeries && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-primary/15 border border-primary/30 text-secondary">
                <FiClock className="text-xs" />
                3-Month Continuous Series
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-white mb-5 leading-tight">
            {event.title}
          </h1>

          {event.theme && (
            <div className="mb-6 p-4 rounded-xl bg-primary/10 border border-primary/30">
              <span className="text-[11px] font-mono uppercase tracking-widest text-secondary block mb-1">
                Official Theme
              </span>
              <p className="text-base md:text-lg font-medium text-white italic">
                &ldquo;{event.theme}&rdquo;
              </p>
            </div>
          )}

          <p className="text-base md:text-lg text-white/85 leading-relaxed">
            {event.description}
          </p>

          {/* Optional Verified Metadata Row (only shown if populated) */}
          {(hasVenue || hasOrganizers || event.externalLink) && (
            <div className="mt-7 pt-6 border-t border-white/10 flex flex-wrap items-center gap-6 text-sm">
              {hasVenue && (
                <div className="flex items-center gap-2.5 text-white/90">
                  <FiMapPin className="text-secondary" />
                  <span>{event.venue}</span>
                </div>
              )}

              {hasOrganizers && (
                <div className="flex items-center gap-2.5 text-white/90">
                  <FiUsers className="text-primary" />
                  <span>{event.organizers.join(', ')}</span>
                </div>
              )}

              {event.externalLink && (
                <a
                  href={event.externalLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-white font-semibold text-xs md:text-sm transition-colors"
                >
                  <span>{event.externalLinkLabel || 'Visit Event Portal'}</span>
                  <FiExternalLink />
                </a>
              )}
            </div>
          )}
        </motion.header>

        {/* Objectives & Key Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-10">
          {event.objectives?.length > 0 && (
            <section className="glass-card p-6 md:p-8 border border-white/10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                  <FiTarget />
                </div>
                <h2 className="text-xl font-heading font-bold text-white">Event Objectives</h2>
              </div>
              <ul className="space-y-3.5">
                {event.objectives.map((objective) => (
                  <li key={objective} className="flex items-start gap-3 text-sm md:text-base text-muted">
                    <FiCheckCircle className="text-secondary mt-1 shrink-0" />
                    <span>{objective}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {event.highlights?.length > 0 && (
            <section className="glass-card p-6 md:p-8 border border-white/10">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-secondary/15 border border-secondary/30 flex items-center justify-center text-secondary">
                  <FiAward />
                </div>
                <h2 className="text-xl font-heading font-bold text-white">Key Highlights</h2>
              </div>
              <ul className="space-y-3.5">
                {event.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-3 text-sm md:text-base text-muted">
                    <FiCheckCircle className="text-primary mt-1 shrink-0" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Verified Winners & Results (Strictly Hidden When Unavailable) */}
        {hasWinners && (
          <section className="glass-card p-6 md:p-8 border border-white/10 mb-10">
            <h2 className="text-2xl font-heading font-bold text-white mb-5">
              Winners &amp; Results
            </h2>
            <ul className="space-y-3">
              {event.winners.map((winner, index) => (
                <li
                  key={index}
                  className="p-4 rounded-xl bg-white/[0.04] border border-white/10 text-white/90 text-sm md:text-base"
                >
                  {winner}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Event Photographs (Only Rendered When Verified Images Exist) */}
        {event.images?.length > 0 && (
          <section className="mb-12" aria-labelledby="event-photos-heading">
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-secondary block mb-1">
                  Visual Archive
                </span>
                <h2 id="event-photos-heading" className="text-2xl md:text-3xl font-heading font-bold text-white">
                  Event Photographs ({event.images.length})
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {event.images.map((photo, index) => (
                <figure
                  key={photo.id}
                  className="glass-card overflow-hidden border border-white/10 hover:border-secondary/45 transition-all group"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`Preview photo: ${photo.caption}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-black/40 cursor-pointer block"
                  >
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 border border-white/20 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <FiMaximize2 className="text-xs" />
                    </span>
                  </button>
                  <figcaption className="p-4 text-xs md:text-sm text-white/85">
                    {photo.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Related Student Achievements (Strictly Hidden When Unavailable) */}
        {relatedAchievements.length > 0 && (
          <section className="mb-12" aria-labelledby="related-achievements-heading">
            <h2
              id="related-achievements-heading"
              className="text-2xl md:text-3xl font-heading font-bold text-white mb-6"
            >
              Related Student Achievements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {relatedAchievements.map((achievement) => (
                <AchievementCard
                  key={achievement.id}
                  achievement={achievement}
                  onPreviewMedia={(item, src) =>
                    setCertificatePreview([
                      {
                        src,
                        alt: `${item.studentName || 'ACM Shivalik Student/Team'} – ${item.eventName}`,
                        caption: `${item.studentName || 'ACM Shivalik Student/Team'} • ${item.eventName} (${item.position})`,
                        eventTitle: item.recognitionLabel || item.category,
                        periodLabel: item.achievementDate || event.periodLabel,
                      },
                    ])
                  }
                />
              ))}
            </div>
          </section>
        )}

        {/* Previous / Next Event & Back Actions */}
        <nav
          aria-label="Event navigation"
          className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4"
        >
          <div className="flex flex-wrap gap-3">
            <Link
              to="/events"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/15 text-sm text-white hover:border-secondary/50 transition-colors"
            >
              <FiArrowLeft />
              <span>All Events</span>
            </Link>
            <Link
              to="/#our-journey"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass border border-white/15 text-sm text-muted hover:text-white transition-colors"
            >
              <span>View Timeline</span>
            </Link>
          </div>

          <div className="flex flex-wrap gap-3 justify-end">
            {prev && (
              <Link
                to={`/events/${prev.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full glass border border-white/15 text-xs md:text-sm text-white/90 hover:border-primary/50 transition-colors"
              >
                <FiArrowLeft />
                <span>{prev.title}</span>
              </Link>
            )}
            {next && (
              <Link
                to={`/events/${next.id}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary/20 border border-primary/40 text-xs md:text-sm text-white hover:bg-primary/30 transition-colors"
              >
                <span>{next.title}</span>
                <FiArrowRight />
              </Link>
            )}
          </div>
        </nav>
      </div>

      {lightboxIndex !== null && (
        <LightboxModal
          photos={event.images.map((img) => ({
            ...img,
            eventTitle: event.title,
            periodLabel: event.periodLabel,
          }))}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}

      {certificatePreview && (
        <LightboxModal
          photos={certificatePreview}
          activeIndex={0}
          onClose={() => setCertificatePreview(null)}
          onNavigate={() => {}}
        />
      )}
    </div>
  );
};

export default EventDetail;
