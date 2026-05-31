import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiMessageSquare } from 'react-icons/fi';

const TESTIMONIALS = [
  {
    quote: "Joining ACM was the best decision of my college life. The peer-to-peer learning and mentorship I received helped me land my dream internship.",
    author: "Rahul Verma",
    role: "Software Engineer Intern at Google",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
  },
  {
    quote: "The Hackathons and open source projects completely transformed my technical skills. I went from a beginner to leading a technical domain.",
    author: "Sneha Patil",
    role: "Former Technical Head",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200"
  },
  {
    quote: "ACM provides an ecosystem where innovation thrives. The design workshops helped me build a portfolio that stands out in the industry.",
    author: "Arjun Nair",
    role: "Product Designer",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200"
  }
];

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-32 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Voices</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold">Student <span className="text-gradient">Stories</span></h2>
        </div>

        <div className="max-w-4xl mx-auto relative">
          <div className="absolute top-0 left-0 text-6xl text-white/5 font-heading">"</div>
          
          <div className="glass-card p-8 md:p-12 relative overflow-hidden min-h-[300px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-center"
              >
                <FiMessageSquare className="text-3xl text-secondary mx-auto mb-6 opacity-50" />
                <p className="text-xl md:text-2xl font-medium leading-relaxed mb-8 text-white/90">
                  "{TESTIMONIALS[currentIndex].quote}"
                </p>
                
                <div className="flex flex-col items-center gap-4">
                  <img 
                    src={TESTIMONIALS[currentIndex].image} 
                    alt={TESTIMONIALS[currentIndex].author}
                    className="w-16 h-16 rounded-full object-cover border-2 border-secondary"
                  />
                  <div>
                    <h4 className="font-bold text-lg">{TESTIMONIALS[currentIndex].author}</h4>
                    <p className="text-secondary text-sm">{TESTIMONIALS[currentIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mt-8">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 hover:text-secondary transition-all"
            >
              <FiChevronLeft className="text-xl" />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-white/10 hover:text-secondary transition-all"
            >
              <FiChevronRight className="text-xl" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
