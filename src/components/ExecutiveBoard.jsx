import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

const BOARD = [
  { role: 'Chairperson', name: 'Rifat Parvez', image: '/rifat.jpeg' },
  { role: 'Vice Chairperson', name: 'Shivam Kumar', image: '/shivam.jpeg' },
  { role: 'Secretary', name: 'Gaurav Kumar', image: '/gaurav.jpeg' },
  { role: 'Treasurer', name: 'Aman Bhardwaj', image: '/aman_b.jpeg' },
  { role: 'Graphic Head', name: 'Kumar Satyam', image: '/kumar_satyam_new.jpeg', objectPosition: 'object-[center_15%]' },
];

const BoardCard = ({ member, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      whileHover={{ scale: 1.05, rotateY: 10, zIndex: 10 }}
      className="glass-card relative group cursor-pointer perspective-1000 h-full"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div className="relative overflow-hidden rounded-t-2xl aspect-[4/5] bg-black/40">
        <img 
          src={member.image} 
          alt={member.name}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${member.objectPosition || 'object-top'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />
        
        {/* Social Icons - Slide up on hover */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4 translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          {[FiGithub, FiLinkedin, FiTwitter].map((Icon, i) => (
            <motion.a 
              key={i}
              href="#"
              whileHover={{ y: -3, color: '#38BDF8' }}
              className="w-10 h-10 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <Icon />
            </motion.a>
          ))}
        </div>
      </div>
      
      <div className="p-6 text-center relative z-10 bg-background/50 backdrop-blur-md rounded-b-2xl border-t border-white/5">
        <h3 className="text-xl font-heading font-semibold mb-1">{member.name}</h3>
        <p className="text-secondary text-sm font-medium tracking-wide">{member.role}</p>
      </div>

      {/* Dynamic Glow Shadow */}
      <div className="absolute -inset-2 bg-gradient-to-b from-primary/0 to-primary/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10" />
    </motion.div>
  );
};

const ExecutiveBoard = () => {
  return (
    <section className="py-32 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Leadership</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">Executive <span className="text-gradient">Board</span></h2>
          <p className="text-muted max-w-2xl mx-auto text-lg">Meet the dedicated student leaders driving our vision forward.</p>
        </motion.div>

        {/* Top Leaders */}
        <div className="flex flex-wrap justify-center gap-8 mb-8 md:mb-12">
          <div className="w-full sm:w-[350px]">
            <BoardCard member={BOARD[0]} index={0} />
          </div>
          <div className="w-full sm:w-[350px]">
            <BoardCard member={BOARD[1]} index={1} />
          </div>
        </div>

        {/* Rest of the board */}
        <div className="flex flex-wrap justify-center gap-8">
          {BOARD.slice(2).map((member, i) => (
            <div key={member.name} className="w-full sm:w-[300px]">
              <BoardCard member={member} index={i + 2} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExecutiveBoard;
