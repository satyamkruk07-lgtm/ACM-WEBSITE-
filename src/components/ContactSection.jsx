import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiInstagram, FiLinkedin, FiGithub } from 'react-icons/fi';

const ContactSection = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className="py-32 relative overflow-hidden bg-transparent">
      {/* Background elements */}
      <div className="absolute top-1/4 -right-64 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] -z-10" />
      <div className="absolute bottom-1/4 -left-64 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10" />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Connect</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Get in <span className="text-gradient">Touch</span></h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-7xl mx-auto">
          
          {/* Contact Details (Left) */}
          <div className="w-full lg:w-5/12 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-card p-8 h-full flex flex-col justify-between"
            >
              <div>
                <h3 className="text-2xl font-heading font-bold mb-6">Contact Information</h3>
                
                <div className="space-y-6">
                  <a href="mailto:contact@acmchapter.edu" className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                      <FiMail className="text-xl" />
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Official Email</p>
                      <p className="font-medium text-white group-hover:text-primary transition-colors">contact@acmchapter.edu</p>
                    </div>
                  </a>

                  <a href="tel:+1234567890" className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all">
                      <FiPhone className="text-xl" />
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">Phone Number</p>
                      <p className="font-medium text-white group-hover:text-secondary transition-colors">+1 (234) 567-890</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                      <FiMapPin className="text-xl" />
                    </div>
                    <div>
                      <p className="text-sm text-muted mb-1">College Address</p>
                      <p className="font-medium text-white/90">Shivalik College of Engineering<br/>Dehradun, Uttarakhand, India</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <p className="text-sm font-heading tracking-widest text-muted mb-4 uppercase">Follow Us</p>
                <div className="flex gap-4">
                  {[FiInstagram, FiLinkedin, FiGithub].map((Icon, i) => (
                    <motion.a 
                      key={i}
                      href="#" 
                      whileHover={{ y: -3 }}
                      className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
                    >
                      <Icon />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* Contact Form & Maps (Right) */}
          <div className="w-full lg:w-7/12 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-card p-8 md:p-10"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2 relative group">
                    <label className="text-sm font-medium text-muted ml-1 transition-colors group-focus-within:text-primary">Name</label>
                    <input type="text" required className="w-full bg-background/50 border border-white/10 rounded-xl px-5 py-3 focus:outline-none focus:border-primary transition-all shadow-inner" placeholder="John Doe" />
                  </div>
                  <div className="flex flex-col gap-2 relative group">
                    <label className="text-sm font-medium text-muted ml-1 transition-colors group-focus-within:text-primary">Email</label>
                    <input type="email" required className="w-full bg-background/50 border border-white/10 rounded-xl px-5 py-3 focus:outline-none focus:border-primary transition-all shadow-inner" placeholder="john@example.com" />
                  </div>
                </div>
                
                <div className="flex flex-col gap-2 relative group">
                  <label className="text-sm font-medium text-muted ml-1 transition-colors group-focus-within:text-primary">Subject</label>
                  <input type="text" required className="w-full bg-background/50 border border-white/10 rounded-xl px-5 py-3 focus:outline-none focus:border-primary transition-all shadow-inner" placeholder="Collaboration Inquiry" />
                </div>

                <div className="flex flex-col gap-2 relative group">
                  <label className="text-sm font-medium text-muted ml-1 transition-colors group-focus-within:text-primary">Message</label>
                  <textarea required rows="4" className="w-full bg-background/50 border border-white/10 rounded-xl px-5 py-3 focus:outline-none focus:border-primary transition-all shadow-inner resize-none" placeholder="Your message here..."></textarea>
                </div>

                <motion.button 
                  onHoverStart={() => setIsHovered(true)}
                  onHoverEnd={() => setIsHovered(false)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-premium py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(37,99,235,0.4)] relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Send Message 
                    <motion.div animate={{ x: isHovered ? 5 : 0 }} transition={{ type: "spring" }}>
                      <FiSend />
                    </motion.div>
                  </span>
                  {/* Hover effect overlay */}
                  <div className="absolute inset-0 bg-white/20 opacity-0 hover:opacity-100 transition-opacity duration-300" />
                </motion.button>
              </form>
            </motion.div>

            {/* Google Maps Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="glass-card rounded-2xl overflow-hidden h-64 relative group border border-white/10"
            >
              <div className="absolute inset-0 bg-background/80 flex flex-col items-center justify-center z-10 backdrop-blur-sm opacity-100 group-hover:opacity-0 transition-opacity duration-500">
                <FiMapPin className="text-4xl text-primary mb-2 animate-bounce" />
                <p className="font-heading font-medium tracking-wider text-sm">VIEW ON MAP</p>
              </div>
              {/* This would be the actual iframe in production */}
              <div className="w-full h-full bg-slate-800 flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=800')] bg-cover bg-center opacity-50 transition-transform duration-700 group-hover:scale-105" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
