import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';

const PROJECTS = [
  {
    title: 'Nexus Platform',
    description: 'A decentralized application for student resource sharing built with Next.js and Solidity.',
    tags: ['Next.js', 'Web3', 'Tailwind'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'CodeSync IDE',
    description: 'Real-time collaborative code editor with integrated video calling and AI assistance.',
    tags: ['React', 'WebRTC', 'Node.js'],
    image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'AlgoVision',
    description: 'Interactive visualization tool for complex data structures and algorithms.',
    tags: ['Vue', 'D3.js', 'Python'],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800'
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="group relative rounded-3xl overflow-hidden glass-card border-white/10 hover:border-primary/50 transition-colors duration-500"
    >
      <div className="h-64 overflow-hidden relative">
        <img 
          src={project.image} 
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-background/50 mix-blend-multiply group-hover:bg-background/20 transition-colors duration-500" />
      </div>

      <div className="p-8 relative">
        {/* Glow effect on hover */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <h3 className="text-2xl font-heading font-bold mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-premium transition-all duration-300">
          {project.title}
        </h3>
        <p className="text-muted mb-6 line-clamp-2">{project.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-8">
          {project.tags.map(tag => (
            <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-white/5 border border-white/10 text-secondary">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
            <FiGithub className="text-lg" /> Source Code
          </a>
          <a href="#" className="flex items-center gap-2 text-sm font-medium hover:text-secondary transition-colors">
            <FiExternalLink className="text-lg" /> Live Preview
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectShowcase = () => {
  return (
    <section className="py-32 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8"
        >
          <div>
            <span className="text-secondary font-mono tracking-widest text-sm uppercase mb-4 block">Innovation</span>
            <h2 className="text-4xl md:text-5xl font-heading font-bold">Featured <span className="text-gradient">Projects</span></h2>
          </div>
          <button className="px-6 py-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors font-medium text-sm">
            View All Projects
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectShowcase;
