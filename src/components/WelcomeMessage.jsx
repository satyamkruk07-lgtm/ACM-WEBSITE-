import { motion } from 'framer-motion';
import { CHAPTER_INFO } from '../data/events';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const WelcomeMessage = () => {
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <section id="about" aria-labelledby="about-acm-heading" className="py-24 relative overflow-hidden scroll-mt-24">
      <div
        aria-hidden="true"
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] bg-primary/15 rounded-full blur-[110px] -z-10"
      />

      <div className="container mx-auto px-6">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="max-w-5xl mx-auto glass-card p-8 md:p-14 relative overflow-hidden border border-white/15"
        >
          <div className="relative z-10 text-center flex flex-col items-center">
            <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-5 block">
              About ACM Shivalik • Est. {CHAPTER_INFO.establishedLabel}
            </span>

            <h2
              id="about-acm-heading"
              className="text-3xl md:text-5xl font-heading font-bold mb-6 leading-tight text-white"
            >
              Advancing computing through{' '}
              <span className="text-gradient">innovation</span> and{' '}
              <span className="text-gradient">collaboration</span>.
            </h2>

            <p className="text-base md:text-xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
              Established in February 2026 at Shivalik College of Engineering, Dehradun, the ACM Student Chapter brings together curious learners, builders and aspiring researchers to explore computing, collaborate on real-world problem statements and grow professionally.
            </p>

            <div className="flex items-center gap-4">
              <div className="w-12 h-1 bg-gradient-premium rounded-full" />
              <span className="font-heading font-semibold text-white tracking-wide text-sm md:text-base">
                {CHAPTER_INFO.name}
              </span>
              <div className="w-12 h-1 bg-gradient-premium rounded-full" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WelcomeMessage;
