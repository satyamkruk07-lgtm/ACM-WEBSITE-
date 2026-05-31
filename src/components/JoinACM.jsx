import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FiCheckCircle, FiSend } from 'react-icons/fi';

const BENEFITS = [
  "Access to premium tech workshops",
  "Mentorship from industry experts",
  "Exclusive hackathon team formations",
  "Resume & interview preparation",
  "Networking with alumni"
];

const JoinACM = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"]);

  return (
    <section ref={containerRef} className="py-32 relative overflow-hidden">
      {/* Animated Background Image Parallax */}
      <motion.div 
        style={{ y: backgroundY }}
        className="absolute inset-0 -z-20 opacity-20"
      >
        <img 
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000" 
          alt="Tech background" 
          className="w-full h-full object-cover mix-blend-screen"
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background -z-10" />

      <div className="container mx-auto px-6">
        <div className="glass-card p-1 relative overflow-hidden max-w-5xl mx-auto rounded-3xl">
          <div className="absolute inset-0 bg-gradient-premium opacity-20 animate-pulse" style={{ animationDuration: '4s' }} />
          
          <div className="bg-background/90 backdrop-blur-3xl rounded-[23px] p-8 md:p-16 flex flex-col lg:flex-row gap-16 relative z-10">
            
            <div className="lg:w-1/2">
              <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Membership</span>
              <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Become a <span className="text-gradient">Pioneer</span></h2>
              <p className="text-muted mb-8 text-lg">
                Join our community of over 500+ tech enthusiasts. Get access to exclusive resources and accelerate your career.
              </p>

              <ul className="space-y-4 mb-8">
                {BENEFITS.map((benefit, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3 text-white/90"
                  >
                    <FiCheckCircle className="text-secondary" />
                    <span>{benefit}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="lg:w-1/2">
              <form className="flex flex-col gap-4 bg-white/5 p-8 rounded-2xl border border-white/10">
                <h3 className="text-2xl font-bold mb-4 font-heading">Apply Now</h3>
                
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-muted ml-1">Full Name</label>
                  <input type="text" className="bg-background/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors" placeholder="John Doe" />
                </div>
                
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-muted ml-1">Email Address</label>
                  <input type="email" className="bg-background/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors" placeholder="john@example.com" />
                </div>
                
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-muted ml-1">Domain of Interest</label>
                  <select className="bg-background/50 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-secondary transition-colors text-white appearance-none">
                    <option value="" disabled selected>Select a domain</option>
                    <option value="technical">Technical</option>
                    <option value="design">Design</option>
                    <option value="management">Management</option>
                  </select>
                </div>

                <motion.button 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 w-full bg-gradient-premium py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.4)]"
                >
                  Submit Application <FiSend />
                </motion.button>
              </form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default JoinACM;
