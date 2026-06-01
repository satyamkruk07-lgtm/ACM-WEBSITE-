import React from 'react';
import { motion } from 'framer-motion';
import { FiLinkedin, FiTwitter, FiGithub, FiMail } from 'react-icons/fi';

const FACULTY_COORDINATORS = [
  {
    id: 1,
    name: 'Er. Kshitij Jain',
    designation: 'ACM Faculty Coordinator',
    image: '/kshitij-jain.jpeg',
    linkedin: '#',
    mail: '#'
  },
  {
    id: 2,
    name: 'Dr. Santosh Joshi',
    designation: 'Faculty Coordinator',
    image: 'https://shivalikcollege.edu.in/wp-content/uploads/2023/11/Santosh-JoshI.jpg',
    linkedin: '#',
    mail: '#'
  },
  {
    id: 3,
    name: 'Ms. Shivali Pundir',
    designation: 'Faculty Coordinator',
    image: '/shivali.jpeg',
    linkedin: '#',
    mail: '#'
  }
];

const STUDENT_COORDINATORS = [
  { id: 1, name: 'Rifat Parvez', designation: 'Chairperson', image: '/rifat.jpeg', linkedin: '#', mail: '#' },
  { id: 2, name: 'Shivam Kumar', designation: 'Vice Chairperson', image: '/shivam.jpeg', linkedin: '#', mail: '#' },
  { id: 3, name: 'Aman Bhardwaj', designation: 'Treasurer', image: '/aman_b.jpeg', linkedin: '#', mail: '#' },
  { id: 4, name: 'Gaurav Kumar', designation: 'Secretary', image: '/gaurav.jpeg', linkedin: '#', mail: '#' },
  { id: 5, name: 'Kumar Satyam', designation: 'Graphic Head', image: '/kumar_satyam.jpeg', linkedin: '#', mail: '#' },
  { id: 6, name: 'Prashant Sekhar', designation: 'C.A Lead', image: '/prashant.jpeg', linkedin: '#', mail: '#' },
  { id: 7, name: 'Ishant', designation: 'C.R Head', image: '/ishant.jpeg', linkedin: '#', mail: '#' },
  { id: 8, name: 'Himanshu Kumar', designation: 'Media Head', image: '/himanshu.jpeg', linkedin: '#', mail: '#' },
  { id: 9, name: 'Priyanjali', designation: 'Vice Media Head', image: '/priyanjali.jpeg', linkedin: '#', mail: '#' },
  { id: 10, name: 'Shubham Shah', designation: 'ACM Member', image: '/shubham.jpeg', linkedin: '#', mail: '#' },
  { id: 11, name: 'Prachi Rawat', designation: 'ACM Member', image: '/prachi.jpeg', linkedin: '#', mail: '#' },
  { id: 12, name: 'Srishti Raj', designation: 'ACM Member', image: '/srishti.jpeg', linkedin: '#', mail: '#' }
];

const TeamMemberCard = ({ member, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    className="glass-card group overflow-hidden relative border border-white/10 hover:border-primary/50 transition-colors"
  >
    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-[50px] -z-10 group-hover:bg-primary/40 transition-colors duration-500" />
    
    <div className="h-80 w-full overflow-hidden bg-black/40">
      {member.image ? (
        <img 
          src={member.image} 
          alt={member.name} 
          className="w-full h-full object-cover object-top transition-all duration-500 scale-100 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-muted">
          No Image
        </div>
      )}
    </div>
    
    <div className="p-6 relative bg-gradient-to-t from-black/80 to-transparent -mt-12">
      <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-primary transition-colors">{member.name}</h3>
      <p className="text-secondary text-sm font-mono uppercase tracking-wider mb-4">{member.designation}</p>
      
      <div className="flex gap-3">
        {member.linkedin && (
          <a href={member.linkedin} className="w-8 h-8 rounded-full glass flex items-center justify-center text-muted hover:text-white hover:bg-primary/50 transition-all">
            <FiLinkedin size={14} />
          </a>
        )}
        {member.mail && (
          <a href={member.mail} className="w-8 h-8 rounded-full glass flex items-center justify-center text-muted hover:text-white hover:bg-primary/50 transition-all">
            <FiMail size={14} />
          </a>
        )}
      </div>
    </div>
  </motion.div>
);

const OurTeam = () => {
  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">The People Behind The Screen</span>
          <h1 className="text-5xl md:text-7xl font-heading font-black mb-6">Our <span className="text-gradient">Team</span></h1>
          <p className="text-muted max-w-2xl mx-auto text-lg">
            Meet the brilliant minds driving the ACM Shivalik Student Chapter. 
            A collective of innovators, leaders, and tech enthusiasts.
          </p>
        </motion.div>

        {/* 1. Faculty Coordinators Section */}
        <div className="mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold">Faculty Coordinators</h2>
            <div className="h-[1px] flex-grow bg-gradient-to-r from-primary/50 to-transparent"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {FACULTY_COORDINATORS.map((member, index) => (
              <TeamMemberCard key={member.id} member={member} index={index} />
            ))}
          </div>
        </div>

        {/* 2. Students Coordinators Section */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-4 mb-10"
          >
            <h2 className="text-3xl md:text-4xl font-heading font-bold">Student Coordinators</h2>
            <div className="h-[1px] flex-grow bg-gradient-to-r from-secondary/50 to-transparent"></div>
          </motion.div>

          {STUDENT_COORDINATORS.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {STUDENT_COORDINATORS.map((member, index) => (
                <TeamMemberCard key={member.id} member={member} index={index} />
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center border-dashed border-2 border-white/20">
              <p className="text-muted text-lg">Student Coordinators will be announced soon. Stay tuned!</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default OurTeam;
