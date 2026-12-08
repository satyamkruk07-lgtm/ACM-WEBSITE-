import { motion } from 'framer-motion';
import {
  FiAward,
  FiCalendar,
  FiCompass,
  FiExternalLink,
  FiImage,
  FiMapPin,
  FiStar,
  FiTrendingUp,
  FiUser,
  FiUsers,
} from 'react-icons/fi';
import { Link } from 'react-router-dom';
import { ACHIEVEMENTS_SECTION_META } from '../data/achievements';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const BADGE_STYLES = {
  '1st': {
    pill: 'bg-amber-400/15 border-amber-300/50 text-amber-200',
    accentBorder: 'hover:border-amber-300/45',
    topStripe: 'from-amber-400/70 via-amber-200/40 to-transparent',
    icon: FiAward,
  },
  '2nd': {
    pill: 'bg-sky-400/15 border-sky-300/50 text-sky-200',
    accentBorder: 'hover:border-sky-300/45',
    topStripe: 'from-sky-300/70 via-cyan-300/35 to-transparent',
    icon: FiAward,
  },
  '3rd': {
    pill: 'bg-orange-400/15 border-orange-300/50 text-orange-200',
    accentBorder: 'hover:border-orange-300/45',
    topStripe: 'from-orange-300/70 via-amber-500/30 to-transparent',
    icon: FiAward,
  },
  top5: {
    pill: 'bg-emerald-400/15 border-emerald-300/45 text-emerald-200',
    accentBorder: 'hover:border-emerald-300/45',
    topStripe: 'from-emerald-400/65 via-teal-300/30 to-transparent',
    icon: FiStar,
  },
  top10: {
    pill: 'bg-indigo-400/15 border-indigo-300/45 text-indigo-200',
    accentBorder: 'hover:border-indigo-300/45',
    topStripe: 'from-indigo-400/65 via-primary/35 to-transparent',
    icon: FiTrendingUp,
  },
  participation: {
    pill: 'bg-violet-400/15 border-violet-300/40 text-violet-200',
    accentBorder: 'hover:border-violet-300/45',
    topStripe: 'from-violet-400/55 via-secondary/30 to-transparent',
    icon: FiCompass,
  },
};

/**
 * Reusable recognition card supporting verified awards, rankings, and participation exposure.
 * Strictly avoids displaying unverified/empty personal metadata.
 */
const AchievementCard = ({
  achievement,
  index = 0,
  headingAs = 'h4',
  onPreviewMedia,
  onPreviewCertificate,
}) => {
  const prefersReducedMotion = usePrefersReducedMotion();
  const badgeConfig = BADGE_STYLES[achievement.badgeTier] || BADGE_STYLES.participation;
  const BadgeIcon = badgeConfig.icon;
  const isParticipation = achievement.recordType === 'participation';
  const CardHeadingTag = headingAs;
  const handlePreview = onPreviewMedia || onPreviewCertificate;

  const hasVerifiedStudent = Boolean(achievement.studentName);
  const studentDisplayLabel = hasVerifiedStudent
    ? achievement.studentName
    : ACHIEVEMENTS_SECTION_META.defaultStudentLabel;

  const previewSrc = achievement.certificate || achievement.image;
  const hasAdditionalDetails = Boolean(
    achievement.description ||
      achievement.certificate ||
      achievement.image ||
      achievement.relatedEventId ||
      achievement.detailsUrl
  );

  return (
    <motion.article
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className={`glass-card border border-white/10 ${badgeConfig.accentBorder} transition-all duration-300 overflow-hidden flex flex-col h-full relative`}
    >
      {/* Subtle Top Rank Accent Line */}
      <div
        aria-hidden="true"
        className={`h-[2px] w-full bg-gradient-to-r ${badgeConfig.topStripe}`}
      />

      {/* Top Category & Prominent Position Badge */}
      <div className="px-6 pt-5 pb-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-2.5">
        <span className="text-[11px] font-mono uppercase tracking-wider px-3 py-1 rounded-full bg-white/5 border border-white/10 text-secondary">
          {achievement.category}
        </span>

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full border ${badgeConfig.pill}`}
        >
          <BadgeIcon className="text-sm shrink-0" />
          <span>{achievement.position}</span>
        </span>
      </div>

      {/* Main Content */}
      <div className="p-6 flex flex-col flex-grow">
        <span className="text-[11px] font-mono uppercase tracking-widest text-muted mb-2 block">
          {achievement.recognitionLabel}
        </span>

        <CardHeadingTag className="text-lg md:text-xl font-heading font-bold text-white leading-snug mb-4">
          {achievement.eventName}
        </CardHeadingTag>

        {/* Verified Student or Neutral Presentation */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10 mb-4">
          {achievement.image ? (
            <img
              src={achievement.image}
              alt={`${studentDisplayLabel}`}
              loading="lazy"
              className="w-10 h-10 rounded-full object-cover border border-white/20 shrink-0"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-primary/15 border border-primary/25 flex items-center justify-center text-secondary shrink-0">
              {hasVerifiedStudent ? <FiUser /> : <FiUsers />}
            </div>
          )}

          <div className="min-w-0">
            <p className="text-[10px] font-mono uppercase tracking-wider text-muted">
              {hasVerifiedStudent
                ? isParticipation
                  ? 'Participant'
                  : 'Recognized Student'
                : 'Representation'}
            </p>
            <p className="text-sm font-semibold text-white truncate">{studentDisplayLabel}</p>
            {achievement.department && (
              <p className="text-xs text-muted truncate">{achievement.department}</p>
            )}
          </div>
        </div>

        {/* Verified Optional Date / Venue (strictly omitted when null) */}
        {(achievement.achievementDate || achievement.venue) && (
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted mb-4">
            {achievement.achievementDate && (
              <span className="inline-flex items-center gap-1.5 font-mono">
                <FiCalendar className="text-secondary" />
                {achievement.achievementDate}
              </span>
            )}
            {achievement.venue && (
              <span className="inline-flex items-center gap-1.5">
                <FiMapPin className="text-primary" />
                {achievement.venue}
              </span>
            )}
          </div>
        )}

        {/* Optional Verified Description */}
        {achievement.description && (
          <p className="text-sm text-muted leading-relaxed mb-5">{achievement.description}</p>
        )}

        {/* Actions: Only rendered when additional verified details exist */}
        {hasAdditionalDetails && (
          <div className="mt-auto pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
            {previewSrc && (
              <button
                type="button"
                onClick={() => handlePreview?.(achievement, previewSrc)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-white transition-colors cursor-pointer"
              >
                <FiImage />
                <span>{achievement.certificate ? 'View Certificate' : 'View Photograph'}</span>
              </button>
            )}

            {achievement.relatedEventId && (
              <Link
                to={`/events/${achievement.relatedEventId}`}
                className="inline-flex items-center gap-1 text-xs font-semibold text-white/90 hover:text-secondary transition-colors"
              >
                <span>View Details</span>
                <FiExternalLink className="text-[11px]" />
              </Link>
            )}

            {achievement.detailsUrl && (
              <a
                href={achievement.detailsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-semibold text-white/90 hover:text-secondary transition-colors"
              >
                <span>View Details</span>
                <FiExternalLink className="text-[11px]" />
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
};

export default AchievementCard;
