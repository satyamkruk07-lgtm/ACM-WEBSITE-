import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/40 backdrop-blur-[40px] border-b border-white/10 py-4' : 'bg-transparent py-6'}`}
    >
      <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 cursor-pointer">
          <img src="/logo.png" alt="Shivalik College ACM Logo" className="h-[68px] w-auto object-contain" />
          <div className="flex flex-col justify-center">
            <span className="text-xl md:text-2xl font-heading font-black tracking-widest text-white leading-none">ACM</span>
            <span className="text-[10px] md:text-xs font-mono font-bold tracking-[0.2em] text-secondary leading-none mt-1 uppercase">Shivalik</span>
          </div>
        </Link>

        <ul className="hidden md:flex gap-8 items-center font-medium text-sm text-muted">
          <li className="hover:text-white transition-colors cursor-pointer"><Link to="/">Home</Link></li>
          <li className="hover:text-white transition-colors cursor-pointer"><Link to="/upcoming-events">Upcoming Events</Link></li>
          <li className="hover:text-white transition-colors cursor-pointer"><Link to="/past-events">Past Events</Link></li>
          <li className="hover:text-white transition-colors cursor-pointer"><Link to="/our-team">Our Team</Link></li>
        </ul>

        <button className="bg-white/10 hover:bg-white/20 border border-white/20 px-6 py-2 rounded-full font-medium transition-all backdrop-blur-md hidden md:block">
          Join Now
        </button>

        {/* Mobile menu button placeholder */}
        <div className="md:hidden w-8 h-8 flex flex-col justify-center gap-1.5 cursor-pointer">
          <div className="w-full h-0.5 bg-white rounded-full"></div>
          <div className="w-full h-0.5 bg-white rounded-full"></div>
          <div className="w-2/3 h-0.5 bg-white rounded-full"></div>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
