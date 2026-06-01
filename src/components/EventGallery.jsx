import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const EVENTS = [
  { title: 'HACKNATION 1.0 2K26', category: 'Competition', height: 'h-96', image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=800' },
  { title: 'HACKNATION 1.0 2K26', category: 'Learning', height: 'h-64', image: 'https://images.unsplash.com/photo-1485827404727-828b62f462c1?auto=format&fit=crop&q=80&w=800' },
  { title: 'HACKNATION 1.0 2K26', category: 'Workshop', height: 'h-80', image: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=800' },
  { title: 'HACKNATION 1.0 2K26', category: 'Talk', height: 'h-72', image: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&q=80&w=800' },
  { title: 'HACKNATION 1.0 2K26', category: 'Community', height: 'h-96', image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800' },
];

const EventCard = ({ event, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`relative rounded-2xl overflow-hidden group cursor-pointer mb-6 ${event.height}`}
    >
      <img 
        src={event.image} 
        alt={event.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      
      <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
      
      <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <span className="text-secondary text-sm font-semibold tracking-wider uppercase mb-2 block">
          {event.category}
        </span>
        <h3 className="text-2xl font-heading font-bold text-white">{event.title}</h3>
      </div>
    </motion.div>
  );
};

const EventGallery = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Gallery</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Recent <span className="text-gradient">Events</span></h2>
        </motion.div>

        {/* Masonry Layout with Parallax columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <motion.div style={{ y: y1 }} className="flex flex-col gap-6">
            <EventCard event={EVENTS[0]} index={0} />
            <EventCard event={EVENTS[1]} index={1} />
          </motion.div>
          <motion.div style={{ y: y2 }} className="flex flex-col gap-6 md:-mt-20">
            <EventCard event={EVENTS[2]} index={2} />
            <EventCard event={EVENTS[3]} index={3} />
          </motion.div>
          <motion.div style={{ y: y3 }} className="flex flex-col gap-6">
            <EventCard event={EVENTS[4]} index={4} />
            {/* Duplicate first event for masonry balance */}
            <EventCard event={{...EVENTS[0], height: 'h-64'}} index={5} />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default EventGallery;
