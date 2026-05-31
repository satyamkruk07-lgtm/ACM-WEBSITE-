import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiMapPin, FiArrowRight } from 'react-icons/fi';

const UPCOMING_EVENTS = [
  {
    id: 1,
    title: 'HackNation 2.0',
    date: '2026-08-15T09:00:00',
    displayDate: 'August 15, 2026',
    time: '09:00 AM - 09:00 PM (48 Hours)',
    venue: 'Main Auditorium, SCET',
    description: 'Join the ultimate 48-hour coding marathon. Build innovative solutions for real-world problems and win prizes worth 1 Lakh INR.',
    image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&q=80&w=1200',
    tags: ['Hackathon', 'Coding', 'Prizes']
  },
  {
    id: 2,
    title: 'AI/ML Bootcamp',
    date: '2026-09-01T10:00:00',
    displayDate: 'September 1, 2026',
    time: '10:00 AM - 04:00 PM',
    venue: 'Lab 4, CSE Department',
    description: 'A hands-on bootcamp covering the fundamentals of Machine Learning, Neural Networks, and practical implementation using Python and TensorFlow.',
    image: 'https://images.unsplash.com/photo-1485827404727-828b62f462c1?auto=format&fit=crop&q=80&w=1200',
    tags: ['AI', 'Workshop', 'Python']
  }
];

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      const difference = new Date(targetDate) - new Date();
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        });
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="flex gap-4">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <div className="w-16 h-16 md:w-20 md:h-20 glass flex items-center justify-center rounded-xl border border-white/10 text-2xl md:text-3xl font-heading font-black text-white shadow-inner">
            {value.toString().padStart(2, '0')}
          </div>
          <span className="text-xs text-muted uppercase tracking-wider mt-2 font-medium">{unit}</span>
        </div>
      ))}
    </div>
  );
};

const UpcomingEvents = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Calendar</span>
          <h1 className="text-5xl md:text-7xl font-heading font-black mb-6">Upcoming <span className="text-gradient">Events</span></h1>
          <p className="text-muted max-w-2xl mx-auto text-lg">Mark your calendars. Prepare to learn, build, and innovate with our upcoming technical events.</p>
        </motion.div>

        <div className="space-y-20 max-w-6xl mx-auto">
          {UPCOMING_EVENTS.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="glass-card overflow-hidden group"
            >
              <div className="flex flex-col lg:flex-row">
                
                {/* Event Image Banner */}
                <div className="w-full lg:w-1/2 relative h-[300px] lg:h-auto overflow-hidden">
                  <img 
                    src={event.image} 
                    alt={event.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-80" />
                  
                  <div className="absolute top-6 left-6 flex gap-2">
                    {event.tags.map(tag => (
                      <span key={tag} className="glass px-3 py-1 rounded-full text-xs font-semibold text-white uppercase tracking-wider border border-white/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Event Details */}
                <div className="w-full lg:w-1/2 p-8 md:p-12 relative flex flex-col justify-center">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10 group-hover:bg-primary/20 transition-colors duration-500" />
                  
                  <h2 className="text-3xl md:text-4xl font-heading font-bold mb-6 text-white group-hover:text-primary transition-colors duration-300">
                    {event.title}
                  </h2>
                  
                  <p className="text-muted text-lg leading-relaxed mb-8">
                    {event.description}
                  </p>

                  <div className="space-y-4 mb-10">
                    <div className="flex items-center gap-4 text-white/90">
                      <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-primary">
                        <FiCalendar />
                      </div>
                      <span className="font-medium text-lg">{event.displayDate}</span>
                    </div>
                    <div className="flex items-center gap-4 text-white/90">
                      <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-secondary">
                        <FiClock />
                      </div>
                      <span className="font-medium">{event.time}</span>
                    </div>
                    <div className="flex items-center gap-4 text-white/90">
                      <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-accent">
                        <FiMapPin />
                      </div>
                      <span className="font-medium">{event.venue}</span>
                    </div>
                  </div>

                  <div className="mb-10">
                    <CountdownTimer targetDate={event.date} />
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full md:w-auto px-8 py-4 bg-gradient-premium rounded-xl font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.4)] group/btn"
                  >
                    Register Now <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UpcomingEvents;
