import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiAward,
  FiCode,
  FiCompass,
  FiCpu,
  FiLayers,
  FiUsers,
} from 'react-icons/fi';
import {
  ACHIEVEMENT_CATEGORIES,
  ACHIEVEMENT_MAIN_FILTERS,
  ACHIEVEMENTS_SECTION_META,
  AWARDS_AND_RANKINGS,
  PARTICIPATION_RECORDS,
  STUDENT_ACHIEVEMENTS,
  getFilteredAchievements,
  hasVerifiedAchievements,
} from '../data/achievements';
import AchievementCard from './AchievementCard';
import LightboxModal from './LightboxModal';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const CATEGORY_ICONS = {
  Hackathons: FiCode,
  Ideathons: FiLayers,
  'Technical Competitions': FiAward,
  'AI & Innovation': FiCpu,
  'Community & Learning': FiUsers,
};

const StudentAchievements = ({ headingAs = 'h2' }) => {
  const [selectedMainFilter, setSelectedMainFilter] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [mediaPreview, setMediaPreview] = useState(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  const hasData = hasVerifiedAchievements();
  const HeadingTag = headingAs;
  const SubHeadingTag = headingAs === 'h1' ? 'h2' : 'h3';
  const CardHeadingTag = headingAs === 'h1' ? 'h3' : 'h4';

  const awardsFiltered = getFilteredAchievements({
    mainType: 'award',
    category: selectedCategory,
  });

  const participationFiltered = getFilteredAchievements({
    mainType: 'participation',
    category: selectedCategory,
  });

  const showAwardsGroup =
    selectedMainFilter === 'all' || selectedMainFilter === 'award';
  const showParticipationGroup =
    selectedMainFilter === 'all' || selectedMainFilter === 'participation';

  const visibleCount =
    (showAwardsGroup ? awardsFiltered.length : 0) +
    (showParticipationGroup ? participationFiltered.length : 0);

  const handlePreviewMedia = (achievement, src) => {
    const label = achievement.studentName || ACHIEVEMENTS_SECTION_META.defaultStudentLabel;
    setMediaPreview([
      {
        src,
        alt: `${achievement.eventName} – ${achievement.position}`,
        caption: `${achievement.eventName} • ${achievement.position} (${label})`,
        eventTitle: achievement.recognitionLabel,
        periodLabel: achievement.achievementDate || achievement.category,
      },
    ]);
  };

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="py-24 md:py-32 relative border-y border-white/5 bg-white/[0.015] scroll-mt-24"
    >
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-secondary font-mono tracking-widest text-xs uppercase mb-4 block">
            Verified Recognition Showcase
          </span>
          <HeadingTag
            id="achievements-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-heading font-black mb-4 text-white tracking-tight"
          >
            {ACHIEVEMENTS_SECTION_META.headingPrefix}{' '}
            <span className="text-gradient">{ACHIEVEMENTS_SECTION_META.headingHighlight}</span>
          </HeadingTag>
          <p className="text-muted max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            {ACHIEVEMENTS_SECTION_META.subtitle}
          </p>
        </motion.div>

        {hasData ? (
          <>
            {/* Summary Metrics Strip (Calculated Strictly From Verified Arrays) */}
            <div className="max-w-3xl mx-auto mb-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-5 border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/15 border border-primary/30 text-secondary flex items-center justify-center text-xl shrink-0">
                  <FiAward />
                </div>
                <div>
                  <div className="text-2xl font-heading font-black text-white">
                    {AWARDS_AND_RANKINGS.length} Verified Rankings
                  </div>
                  <p className="text-xs font-mono uppercase tracking-wider text-muted">
                    Awards &amp; Competitive Placements
                  </p>
                </div>
              </div>

              <div className="glass-card p-5 border border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-violet-500/15 border border-violet-400/30 text-violet-300 flex items-center justify-center text-xl shrink-0">
                  <FiCompass />
                </div>
                <div>
                  <div className="text-2xl font-heading font-black text-white">
                    {PARTICIPATION_RECORDS.length} Technical Exposures
                  </div>
                  <p className="text-xs font-mono uppercase tracking-wider text-muted">
                    External Participation &amp; Learning
                  </p>
                </div>
              </div>
            </div>

            {/* Main Filter Bar: All | Awards & Rankings | Participation & Technical Exposure */}
            <div
              role="tablist"
              aria-label="Filter by achievement type"
              className="flex flex-wrap justify-center gap-2.5 mb-5"
            >
              {ACHIEVEMENT_MAIN_FILTERS.map((filter) => {
                const active = selectedMainFilter === filter.id;
                const count =
                  filter.id === 'all'
                    ? STUDENT_ACHIEVEMENTS.length
                    : filter.id === 'award'
                    ? AWARDS_AND_RANKINGS.length
                    : PARTICIPATION_RECORDS.length;

                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedMainFilter(filter.id)}
                    className={`px-5 py-2.5 rounded-full text-xs md:text-sm font-semibold border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
                      active
                        ? 'bg-primary text-white border-primary shadow-[0_0_20px_rgba(37,99,235,0.35)]'
                        : 'glass text-muted border-white/15 hover:text-white hover:border-white/30'
                    }`}
                  >
                    {filter.label} ({count})
                  </button>
                );
              })}
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter by competition or learning category"
              className="flex flex-wrap justify-center gap-2 mb-14"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                onClick={() => setSelectedCategory('All')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
                  selectedCategory === 'All'
                    ? 'bg-secondary/20 text-white border-secondary/50'
                    : 'bg-white/[0.03] text-muted border-white/10 hover:text-white'
                }`}
              >
                All Categories
              </button>

              {ACHIEVEMENT_CATEGORIES.map((category) => {
                const Icon = CATEGORY_ICONS[category] || FiLayers;
                const active = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedCategory(category)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary ${
                      active
                        ? 'bg-secondary/20 text-white border-secondary/50'
                        : 'bg-white/[0.03] text-muted border-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="text-xs shrink-0 text-secondary" />
                    <span>{category}</span>
                  </button>
                );
              })}
            </div>

            {/* Grouped Recognition Showcase */}
            {visibleCount === 0 ? (
              <div className="glass-card p-10 text-center max-w-2xl mx-auto border border-white/10">
                <p className="text-muted text-sm md:text-base mb-4">
                  No records match the current filter combination ({selectedCategory}).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedMainFilter('all');
                    setSelectedCategory('All');
                  }}
                  className="px-5 py-2 rounded-full bg-primary/20 border border-primary/40 text-xs font-semibold text-white hover:bg-primary/30 transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="space-y-16">
                {/* Group 1: Awards & Rankings */}
                {showAwardsGroup && awardsFiltered.length > 0 && (
                  <div aria-labelledby="awards-rankings-subheading">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-secondary block mb-1">
                          Competitive Placements
                        </span>
                        <SubHeadingTag
                          id="awards-rankings-subheading"
                          className="text-2xl md:text-3xl font-heading font-bold text-white"
                        >
                          Awards &amp; Rankings ({awardsFiltered.length})
                        </SubHeadingTag>
                      </div>
                      <div className="h-px flex-grow max-w-xs bg-gradient-to-r from-primary/50 to-transparent hidden sm:block" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {awardsFiltered.map((achievement, index) => (
                        <AchievementCard
                          key={achievement.id}
                          achievement={achievement}
                          index={index}
                          headingAs={CardHeadingTag}
                          onPreviewMedia={handlePreviewMedia}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* Group 2: Participation & Technical Exposure */}
                {showParticipationGroup && participationFiltered.length > 0 && (
                  <div aria-labelledby="participation-exposure-subheading">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-7">
                      <div>
                        <span className="text-[11px] font-mono uppercase tracking-widest text-violet-300 block mb-1">
                          External Learning &amp; Community Events
                        </span>
                        <SubHeadingTag
                          id="participation-exposure-subheading"
                          className="text-2xl md:text-3xl font-heading font-bold text-white"
                        >
                          Participation &amp; Technical Exposure ({participationFiltered.length})
                        </SubHeadingTag>
                      </div>
                      <div className="h-px flex-grow max-w-xs bg-gradient-to-r from-violet-400/50 to-transparent hidden sm:block" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {participationFiltered.map((record, index) => (
                        <AchievementCard
                          key={record.id}
                          achievement={record}
                          index={index}
                          headingAs={CardHeadingTag}
                          onPreviewMedia={handlePreviewMedia}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </>
        ) : (
          <div className="max-w-3xl mx-auto glass-card p-10 text-center border border-white/15">
            <p className="text-lg text-white/90">{ACHIEVEMENTS_SECTION_META.emptyStateMessage}</p>
          </div>
        )}
      </div>

      {mediaPreview && (
        <LightboxModal
          photos={mediaPreview}
          activeIndex={0}
          onClose={() => setMediaPreview(null)}
          onNavigate={() => {}}
        />
      )}
    </section>
  );
};

export default StudentAchievements;
