import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCalendar, FiClock, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { UPCOMING_EVENTS } from '../data/events';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const update = () => {
      const difference = new Date(targetDate) - new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex flex-wrap gap-3 md:gap-4">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <div className="w-16 h-16 md:w-20 md:h-20 glass flex items-center justify-center rounded-xl border border-white/10 text-2xl md:text-3xl font-heading font-black text-white shadow-inner">
            {value.toString().padStart(2, '0')}
          </div>
          <span className="text-xs text-muted uppercase tracking-wider mt-2 font-medium">
            {unit}
          </span>
        </div>
      ))}
    </div>
  );
};

const UpcomingEvents = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  usePageMeta(
    'Upcoming Events',
    'Upcoming technical sessions, hackathons and initiatives at ACM Student Chapter – Shivalik College of Engineering.'
  );

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-4 block">
            Chapter Calendar
          </span>
          <h1 className="text-4xl md:text-6xl font-heading font-black mb-5 text-white">
            Upcoming <span className="text-gradient">Events</span>
          </h1>
          <p className="text-muted max-w-2xl mx-auto text-base md:text-lg">
            Stay updated on upcoming ACM Shivalik workshops, hackathons and technical initiatives.
          </p>
        </motion.div>

        {UPCOMING_EVENTS.length > 0 ? (
          <div className="space-y-16">
            {UPCOMING_EVENTS.map((event, index) => (
              <motion.div
                key={event.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card overflow-hidden group border border-white/15"
              >
                <div className="flex flex-col lg:flex-row">
                  {event.image && (
                    <div className="w-full lg:w-1/2 relative h-[280px] lg:h-auto overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                  )}

                  <div className="w-full lg:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <h2 className="text-3xl font-heading font-bold mb-4 text-white">
                      {event.title}
                    </h2>
                    <p className="text-muted text-base leading-relaxed mb-6">
                      {event.description}
                    </p>

                    <div className="space-y-3 mb-8 text-sm">
                      {event.displayDate && (
                        <div className="flex items-center gap-3 text-white/90">
                          <FiCalendar className="text-primary" />
                          <span>{event.displayDate}</span>
                        </div>
                      )}
                      {event.time && (
                        <div className="flex items-center gap-3 text-white/90">
                          <FiClock className="text-secondary" />
                          <span>{event.time}</span>
                        </div>
                      )}
                      {event.venue && (
                        <div className="flex items-center gap-3 text-white/90">
                          <FiMapPin className="text-accent" />
                          <span>{event.venue}</span>
                        </div>
                      )}
                    </div>

                    {event.date && (
                      <div className="mb-8">
                        <CountdownTimer targetDate={event.date} />
                      </div>
                    )}

                    {event.registrationLink && (
                      <a
                        href={event.registrationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full md:w-auto px-8 py-4 bg-gradient-premium rounded-xl font-bold inline-flex items-center justify-center gap-2"
                      >
                        Register Now <FiArrowRight />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl mx-auto glass-card p-10 md:p-14 text-center border border-white/15">
            <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-secondary text-2xl mx-auto mb-5">
              <FiCalendar />
            </div>
            <h2 className="text-2xl md:text-3xl font-heading font-bold text-white mb-3">
              Next Chapter Schedule Releasing Soon
            </h2>
            <p className="text-muted text-base max-w-xl mx-auto mb-8 leading-relaxed">
              Our 2026 milestone calendar concluded with November&apos;s International Conference. New upcoming chapter events and workshops will be announced here once finalized.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/events"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary hover:bg-primary/90 text-white text-sm font-semibold transition-colors"
              >
                <span>Explore 2026 Events</span>
                <FiArrowRight />
              </Link>
              <Link
                to="/#our-journey"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-white/15 text-white text-sm font-semibold hover:border-white/30 transition-colors"
              >
                <span>View Our Journey</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UpcomingEvents;
