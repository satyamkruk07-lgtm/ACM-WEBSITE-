import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiAward, FiUsers, FiStar } from 'react-icons/fi';
import EventGallery from '../components/EventGallery'; // Reusing the masonry gallery logic

const PAST_HIGHLIGHTS = [
  {
    title: 'HACKNATION 1.0 2K26',
    description: 'Our flagship hackathon saw record-breaking participation. 50+ teams built incredible solutions over 48 hours.',
    metrics: [
      { label: 'Participants', value: '600+', icon: FiUsers },
      { label: 'Projects Built', value: '120+', icon: FiStar },
      { label: 'Prize Pool', value: '₹50K', icon: FiAward }
    ]
  }
];

const PastEvents = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-[150px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Legacy</span>
          <h1 className="text-5xl md:text-7xl font-heading font-black mb-6">Past <span className="text-gradient">Events</span></h1>
          <p className="text-muted max-w-2xl mx-auto text-lg">A visual journey through our previous hackathons, workshops, and seminars.</p>
        </motion.div>

        {/* Highlights Section */}
        <div className="max-w-5xl mx-auto mb-32">
          {PAST_HIGHLIGHTS.map((highlight, index) => (
            <motion.div
              key={highlight.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-card p-8 md:p-12 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-transparent -z-10" />
              
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-heading font-bold mb-4">{highlight.title} Spotlight</h2>
                <p className="text-muted text-lg max-w-2xl mx-auto">{highlight.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {highlight.metrics.map((metric, i) => {
                  const Icon = metric.icon;
                  return (
                    <motion.div 
                      key={metric.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="glass p-6 rounded-2xl flex flex-col items-center text-center border border-white/5 hover:bg-white/5 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-primary mb-4">
                        <Icon className="text-2xl" />
                      </div>
                      <div className="text-3xl font-heading font-black text-white mb-1">{metric.value}</div>
                      <div className="text-sm text-muted font-medium uppercase tracking-wider">{metric.label}</div>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Reusing the beautiful Masonry Gallery from the homepage component */}
        <div className="relative">
          <div className="absolute -inset-x-6 -inset-y-12 bg-background/50 backdrop-blur-3xl z-10 hidden" id="lightbox">
            {/* Lightbox placeholder for future logic if needed */}
          </div>
          <EventGallery />
        </div>

      </div>
    </div>
  );
};

export default PastEvents;
