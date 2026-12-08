import { motion } from 'framer-motion';
import { FiAward, FiLinkedin, FiMail } from 'react-icons/fi';
import { FACULTY_COORDINATORS } from '../data/team';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const FacultyCoordinator = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const leadFaculty = FACULTY_COORDINATORS[0];

  if (!leadFaculty) return null;

  return (
    <section
      id="team"
      aria-labelledby="faculty-heading"
      className="py-24 relative overflow-hidden scroll-mt-24"
    >
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-3 block">
            Faculty Mentorship
          </span>
          <h2 id="faculty-heading" className="text-4xl md:text-5xl font-heading font-bold text-white">
            Faculty <span className="text-gradient">Coordinator</span>
          </h2>
        </motion.div>

        <div className="glass-card p-7 md:p-12 relative overflow-hidden border border-white/15">
          <div className="flex flex-col md:flex-row gap-10 items-center">
            {/* Profile Image */}
            <div className="w-full md:w-1/3 relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden relative group border border-white/10">
                <img
                  src={leadFaculty.image}
                  alt={leadFaculty.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
                <div className="absolute top-4 right-4 bg-white/10 backdrop-blur-md p-2 rounded-xl border border-white/20 text-secondary">
                  <FiAward className="text-xl" />
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="w-full md:w-2/3">
              <h3 className="text-3xl md:text-4xl font-heading font-black mb-2 text-white">
                {leadFaculty.name}
              </h3>
              <p className="text-lg md:text-xl text-secondary font-medium mb-1">
                {leadFaculty.designation}
              </p>
              <p className="text-muted mb-7 text-sm md:text-base">{leadFaculty.department}</p>

              {leadFaculty.featuredQuote && (
                <blockquote className="text-base md:text-lg text-white/85 leading-relaxed italic pl-5 border-l-2 border-primary/60 mb-6">
                  &ldquo;{leadFaculty.featuredQuote}&rdquo;
                </blockquote>
              )}

              {(leadFaculty.linkedin || leadFaculty.mail) && (
                <div className="flex flex-wrap gap-3 mt-6">
                  {leadFaculty.linkedin && (
                    <a
                      href={leadFaculty.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-5 py-2.5 rounded-full glass hover:bg-white/10 transition-colors border border-white/15 text-sm font-medium"
                    >
                      <FiLinkedin className="text-primary" /> LinkedIn
                    </a>
                  )}
                  {leadFaculty.mail && (
                    <a
                      href={`mailto:${leadFaculty.mail}`}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-full glass hover:bg-white/10 transition-colors border border-white/15 text-sm font-medium"
                    >
                      <FiMail className="text-secondary" /> Contact
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FacultyCoordinator;
