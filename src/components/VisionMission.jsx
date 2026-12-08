import { motion } from 'framer-motion';
import { FiEye, FiTarget, FiZap, FiUsers } from 'react-icons/fi';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const VisionMission = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section aria-labelledby="vision-mission-heading" className="py-16 md:py-24 relative">
      <h2 id="vision-mission-heading" className="sr-only">
        Vision and Mission
      </h2>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Vision Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="glass-card p-8 md:p-12 relative group overflow-hidden border border-white/10 hover:border-primary/40 transition-colors"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-primary text-2xl mb-7">
                <FiEye />
              </div>

              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-white">
                Our <span className="text-primary">Vision</span>
              </h3>
              <p className="text-muted leading-relaxed text-base md:text-lg mb-7">
                To build a recognized student computing community at Shivalik College of Engineering that cultivates technical growth, creative exploration and future technology leaders.
              </p>

              <ul className="space-y-3 text-sm md:text-base">
                <li className="flex items-center gap-3 text-white/90 font-medium">
                  <FiZap className="text-primary shrink-0" /> Technical Excellence
                </li>
                <li className="flex items-center gap-3 text-white/90 font-medium">
                  <FiUsers className="text-primary shrink-0" /> Leadership Development
                </li>
              </ul>
            </div>
          </motion.div>

          {/* Mission Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="glass-card p-8 md:p-12 relative group overflow-hidden border border-white/10 hover:border-secondary/40 transition-colors"
          >
            <div className="relative z-10">
              <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary text-2xl mb-7">
                <FiTarget />
              </div>

              <h3 className="text-2xl md:text-3xl font-heading font-bold mb-4 text-white">
                Our <span className="text-secondary">Mission</span>
              </h3>
              <p className="text-muted leading-relaxed text-base md:text-lg mb-7">
                To advance computing as a science and profession by facilitating collaborative learning, organizing impactful hackathons, workshops and conferences, and empowering students to build meaningful solutions.
              </p>

              <ul className="space-y-3 text-sm md:text-base">
                <li className="flex items-center gap-3 text-white/90 font-medium">
                  <FiZap className="text-secondary shrink-0" /> Collaborative Learning
                </li>
                <li className="flex items-center gap-3 text-white/90 font-medium">
                  <FiUsers className="text-secondary shrink-0" /> Innovation Culture
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisionMission;
