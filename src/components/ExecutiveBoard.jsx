import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiGithub, FiLinkedin } from 'react-icons/fi';
import { EXECUTIVE_BOARD, STUDENT_COORDINATORS, FACULTY_COORDINATORS } from '../data/team';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const BoardCard = ({ member, index, prefersReducedMotion }) => {
  const hasSocials = Boolean(member.github || member.linkedin);

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="glass-card relative group overflow-hidden border border-white/10 hover:border-secondary/45 transition-colors h-full flex flex-col"
    >
      <div className="relative overflow-hidden aspect-[4/5] bg-black/40">
        <img
          src={member.image}
          alt={`${member.name} – ${member.designation}`}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            member.objectPosition || 'object-top'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-80" />

        {hasSocials && (
          <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
            {member.github && (
              <a
                href={member.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} GitHub`}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <FiGithub />
              </a>
            )}
            {member.linkedin && (
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${member.name} LinkedIn`}
                className="w-9 h-9 rounded-full glass flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <FiLinkedin />
              </a>
            )}
          </div>
        )}
      </div>

      <div className="p-5 text-center relative z-10 bg-background/60 backdrop-blur-md border-t border-white/10 flex-grow flex flex-col justify-center">
        <h3 className="text-lg md:text-xl font-heading font-semibold text-white mb-1">
          {member.name}
        </h3>
        <p className="text-secondary text-xs font-mono uppercase tracking-wider">
          {member.designation}
        </p>
      </div>
    </motion.article>
  );
};

const ExecutiveBoard = () => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const totalTeamCount = FACULTY_COORDINATORS.length + STUDENT_COORDINATORS.length;

  return (
    <section aria-labelledby="exec-board-heading" className="py-24 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-3 block">
            Student Leadership
          </span>
          <h2 id="exec-board-heading" className="text-4xl md:text-5xl font-heading font-bold mb-4 text-white">
            Executive <span className="text-gradient">Board</span>
          </h2>
          <p className="text-muted max-w-2xl mx-auto text-base md:text-lg">
            Meet the student leaders steering ACM Shivalik&apos;s technical and community initiatives.
          </p>
        </motion.div>

        {/* Top Leaders */}
        <div className="grid grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto gap-7 mb-7">
          {EXECUTIVE_BOARD.slice(0, 2).map((member, i) => (
            <BoardCard
              key={member.id}
              member={member}
              index={i}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        {/* Remaining Executive Board */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto gap-7">
          {EXECUTIVE_BOARD.slice(2).map((member, i) => (
            <BoardCard
              key={member.id}
              member={member}
              index={i + 2}
              prefersReducedMotion={prefersReducedMotion}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/our-team"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full glass border border-white/15 hover:border-secondary/50 text-sm font-semibold text-white hover:text-secondary transition-all"
          >
            <span>Meet Full Chapter Team ({totalTeamCount} Coordinators)</span>
            <FiArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ExecutiveBoard;
