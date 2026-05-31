import React from 'react';
import { motion } from 'framer-motion';
import { FiTarget, FiEye, FiZap } from 'react-icons/fi';

const AboutCard = ({ title, description, icon: Icon, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      whileHover={{ y: -10 }}
      className="glass-card p-8 flex flex-col items-start gap-6 group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl group-hover:bg-primary/20 transition-colors" />
      
      <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary text-2xl group-hover:scale-110 group-hover:bg-gradient-premium group-hover:text-white group-hover:border-transparent transition-all duration-300">
        <Icon />
      </div>
      
      <div>
        <h3 className="text-2xl font-heading font-semibold mb-3">{title}</h3>
        <p className="text-muted leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
};

const About = () => {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">About Chapter</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Pioneering the <span className="text-gradient">Future</span></h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">We are a community of passionate individuals dedicated to exploring, learning, and creating impactful technology solutions.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <AboutCard 
            title="Our Mission" 
            description="To advance computing as a science and a profession, fostering a community that drives innovation and continuous learning."
            icon={FiTarget}
            delay={0.1}
          />
          <AboutCard 
            title="Our Vision" 
            description="To be the premier student chapter recognized globally for cultivating future leaders and pioneers in the technology landscape."
            icon={FiEye}
            delay={0.2}
          />
          <AboutCard 
            title="Why ACM?" 
            description="Access exclusive resources, connect with industry experts, build real-world projects, and accelerate your career trajectory."
            icon={FiZap}
            delay={0.3}
          />
        </div>
      </div>
    </section>
  );
};

export default About;
