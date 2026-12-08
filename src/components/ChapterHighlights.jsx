import { motion } from 'framer-motion';
import { FiAward, FiCalendar, FiClock, FiCompass, FiLayers } from 'react-icons/fi';
import { getChapterHighlights } from '../data/highlights';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const HIGHLIGHT_ICONS = {
  established: FiCalendar,
  milestones: FiLayers,
  'workshop-series': FiClock,
  domains: FiCompass,
  achievements: FiAward,
};

const ChapterHighlights = () => {
  const highlights = getChapterHighlights();
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section
      id="highlights"
      aria-labelledby="highlights-heading"
      className="py-20 relative z-20 border-y border-white/10 bg-white/[0.02]"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center mb-12">
          <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-3 block">
            Verified Chapter Facts
          </span>
          <h2 id="highlights-heading" className="text-3xl md:text-4xl font-heading font-bold text-white">
            Chapter <span className="text-gradient">Highlights</span>
          </h2>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 ${
            highlights.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
          } gap-6`}
        >
          {highlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[item.id] || FiLayers;
            return (
              <motion.div
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="glass-card p-6 border border-white/10 hover:border-secondary/40 transition-colors flex flex-col justify-between"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/30 text-secondary flex items-center justify-center text-xl mb-5">
                  <Icon />
                </div>
                <div>
                  <div className="text-2xl font-heading font-black text-white mb-1">
                    {item.value}
                  </div>
                  <div className="text-xs font-mono uppercase tracking-wider text-secondary mb-2">
                    {item.label}
                  </div>
                  <p className="text-xs text-muted leading-relaxed">{item.detail}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ChapterHighlights;
