import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiLinkedin, FiAward } from 'react-icons/fi';

const FacultyCoordinator = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <span className="text-primary font-mono tracking-widest text-sm uppercase mb-4 block">Mentorship</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold">Faculty <span className="text-gradient">Coordinator</span></h2>
          </motion.div>

          <div className="glass-card p-8 md:p-12 relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -z-10" />
            
            <div className="flex flex-col md:flex-row gap-12 items-center">
              {/* Profile Image */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="w-full md:w-1/3 relative"
              >
                <div className="aspect-[4/5] rounded-2xl overflow-hidden relative group border border-white/10 shadow-[0_0_40px_rgba(37,99,235,0.2)]">
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" 
                    alt="Dr. Sarah Johnson" 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                  
                  {/* Floating Badge */}
                  <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20 text-primary">
                    <FiAward className="text-2xl" />
                  </div>
                </div>
              </motion.div>

              {/* Profile Details */}
              <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full md:w-2/3"
              >
                <h3 className="text-4xl font-heading font-black mb-2 text-white">Dr. Sarah Johnson</h3>
                <p className="text-xl text-primary font-medium mb-1">Associate Professor</p>
                <p className="text-muted mb-8 tracking-wide">Department of Computer Science & Engineering</p>

                <div className="relative">
                  <div className="absolute top-0 left-0 text-6xl text-white/5 font-heading -translate-x-4 -translate-y-4">"</div>
                  <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 italic relative z-10 pl-6 border-l-2 border-primary/50">
                    Our ACM Student Chapter is a vibrant ecosystem where curiosity meets innovation. I am incredibly proud of the dedication our students show in exploring emerging technologies and building solutions that matter. We strive to create leaders who will shape the digital future.
                  </p>
                </div>

                <div className="flex gap-4 mt-8">
                  <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 transition-colors border border-white/10 font-medium">
                    <FiLinkedin className="text-primary" /> LinkedIn Profile
                  </a>
                  <a href="#" className="flex items-center gap-2 px-6 py-3 rounded-full glass hover:bg-white/10 transition-colors border border-white/10 font-medium">
                    <FiMail className="text-secondary" /> Contact
                  </a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacultyCoordinator;
