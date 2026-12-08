import { motion } from 'framer-motion';
import { FiLinkedin, FiMail } from 'react-icons/fi';
import { FACULTY_COORDINATORS, STUDENT_COORDINATORS } from '../data/team';
import { usePageMeta } from '../hooks/usePageMeta';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const TeamMemberCard = ({ member, index, prefersReducedMotion }) => {
  const imageSrc = member.teamPageImage || member.image;
  const hasLinks = Boolean(member.linkedin || member.mail);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.25) }}
      className="glass-card group overflow-hidden relative border border-white/10 hover:border-primary/50 transition-colors flex flex-col"
    >
      <div className="h-80 w-full overflow-hidden bg-black/40">
        {imageSrc ? (
          <img
            src={imageSrc}
            alt={`${member.name} – ${member.designation}`}
            loading="lazy"
            decoding="async"
            className={`w-full h-full object-cover transition-transform duration-500 scale-100 group-hover:scale-105 ${
              member.objectPosition || 'object-top'
            }`}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted">
            No Image
          </div>
        )}
      </div>

      <div className="p-6 relative bg-gradient-to-t from-black/90 via-black/75 to-transparent -mt-12 flex-grow flex flex-col justify-end">
        <h3 className="text-xl font-heading font-bold text-white mb-1 group-hover:text-secondary transition-colors">
          {member.name}
        </h3>
        <p className="text-secondary text-xs font-mono uppercase tracking-wider">
          {member.designation}
        </p>

        {hasLinks && (
          <div className="flex gap-3 mt-4">
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} LinkedIn`}
                className="w-8 h-8 rounded-full glass flex items-center justify-center text-muted hover:text-white hover:bg-primary/50 transition-all"
              >
                <FiLinkedin size={14} />
              </a>
            )}
            {member.mail && (
              <a
                href={`mailto:${member.mail}`}
                aria-label={`Email ${member.name}`}
                className="w-8 h-8 rounded-full glass flex items-center justify-center text-muted hover:text-white hover:bg-primary/50 transition-all"
              >
                <FiMail size={14} />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
};

const OurTeam = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  usePageMeta(
    'Our Team',
    'Meet the Faculty Coordinators and Student Coordinators leading ACM Student Chapter – Shivalik College of Engineering.'
  );

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-4 block">
            Leadership &amp; Coordinators
          </span>
          <h1 className="text-4xl md:text-6xl font-heading font-black mb-5 text-white">
            Our <span className="text-gradient">Team</span>
          </h1>
          <p className="text-muted max-w-2xl mx-auto text-base md:text-lg">
            Meet the faculty mentors and student leaders driving the ACM Shivalik Student Chapter at Shivalik College of Engineering.
          </p>
        </motion.div>

        {/* Faculty Coordinators Section */}
        <section aria-labelledby="faculty-coordinators-heading" className="mb-20">
          <div className="flex items-center gap-4 mb-10">
            <h2
              id="faculty-coordinators-heading"
              className="text-2xl md:text-3xl font-heading font-bold text-white"
            >
              Faculty Coordinators
            </h2>
            <div className="h-px flex-grow bg-gradient-to-r from-primary/50 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {FACULTY_COORDINATORS.map((member, index) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                index={index}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </section>

        {/* Student Coordinators Section */}
        <section aria-labelledby="student-coordinators-heading">
          <div className="flex items-center gap-4 mb-10">
            <h2
              id="student-coordinators-heading"
              className="text-2xl md:text-3xl font-heading font-bold text-white"
            >
              Student Coordinators
            </h2>
            <div className="h-px flex-grow bg-gradient-to-r from-secondary/50 to-transparent" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
            {STUDENT_COORDINATORS.map((member, index) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                index={index}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default OurTeam;
