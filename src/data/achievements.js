/**
 * @typedef {'award' | 'participation'} AchievementRecordType
 * @typedef {'1st' | '2nd' | '3rd' | 'top5' | 'top10' | 'participation'} AchievementBadgeTier
 *
 * @typedef {Object} StudentAchievement
 * @property {string} id
 * @property {AchievementRecordType} recordType - Distinguishes awards/rankings from participation/exposure
 * @property {string} eventName
 * @property {string|null} studentName - Verified individual/team name, or null when unprovided
 * @property {string|null} department - Optional verified department
 * @property {string} position - Verified achievement, ranking, or participation status
 * @property {AchievementBadgeTier} badgeTier - Controls distinct visual badge treatment
 * @property {string} recognitionLabel - Exact verified recognition category label
 * @property {string} category - Primary UI category filter bucket
 * @property {string[]} [filterCategories] - All matching UI category filters
 * @property {string|null} achievementDate - Verified event date, or null if unverified
 * @property {string|null} venue - Verified venue, or null if unverified
 * @property {string|null} description - Optional verified summary note
 * @property {string|null} image - Verified student/event photograph, or null
 * @property {string|null} certificate - Verified certificate photograph, or null
 * @property {string|null} [relatedEventId] - Optional matching event id from src/data/events.js
 * @property {string|null} [detailsUrl] - Optional verified external detail/report link
 */

export const ACHIEVEMENT_MAIN_FILTERS = [
  { id: 'all', label: 'All Records' },
  { id: 'award', label: 'Awards & Rankings' },
  { id: 'participation', label: 'Participation & Technical Exposure' },
];

export const ACHIEVEMENT_CATEGORIES = [
  'Hackathons',
  'Ideathons',
  'Technical Competitions',
  'AI & Innovation',
  'Community & Learning',
];

export const ACHIEVEMENTS_SECTION_META = {
  headingPrefix: 'OUR STUDENTS.',
  headingHighlight: 'THEIR ACHIEVEMENTS.',
  title: 'OUR STUDENTS. THEIR ACHIEVEMENTS.',
  subtitle:
    'Celebrating the innovation, dedication and accomplishments of ACM Shivalik members.',
  defaultStudentLabel: 'ACM Shivalik Student/Team',
  emptyStateMessage:
    'Every achievement tells a story of dedication, creativity and perseverance. Our student achievements showcase is being updated. Stay tuned!',
};

/**
 * Verified Awards & Rankings records.
 * Add new verified award entries here without modifying UI components.
 * @type {StudentAchievement[]}
 */
export const AWARDS_AND_RANKINGS = [
  {
    id: 'dit-2nd-position',
    recordType: 'award',
    eventName: 'DIT',
    studentName: 'Shivam',
    department: null,
    position: '2nd Position',
    badgeTier: '2nd',
    recognitionLabel: 'Technical Achievement',
    category: 'Technical Competitions',
    filterCategories: ['Technical Competitions'],
    achievementDate: null,
    venue: null,
    description: null,
    image: null,
    certificate: null,
    relatedEventId: null,
    detailsUrl: null,
  },
  {
    id: 'noida-8hr-hackathon-top10',
    recordType: 'award',
    eventName: '8-Hour Hackathon, Noida',
    studentName: null,
    department: null,
    position: 'Top 10',
    badgeTier: 'top10',
    recognitionLabel: 'Hackathon Recognition',
    category: 'Hackathons',
    filterCategories: ['Hackathons'],
    achievementDate: null,
    venue: null,
    description: null,
    image: null,
    certificate: null,
    relatedEventId: null,
    detailsUrl: null,
  },
  {
    id: 'quantum-university-hackathon-top5',
    recordType: 'award',
    eventName: 'Hackathon at Quantum University',
    studentName: null,
    department: null,
    position: 'Top 5',
    badgeTier: 'top5',
    recognitionLabel: 'Hackathon Recognition',
    category: 'Hackathons',
    filterCategories: ['Hackathons'],
    achievementDate: null,
    venue: null,
    description: null,
    image: null,
    certificate: null,
    relatedEventId: null,
    detailsUrl: null,
  },
  {
    id: 'shivatech-ideathon-2nd-position',
    recordType: 'award',
    eventName: 'Shivatech – Ideathon',
    studentName: null,
    department: null,
    position: '2nd Position',
    badgeTier: '2nd',
    recognitionLabel: 'Ideathon Recognition',
    category: 'Ideathons',
    filterCategories: ['Ideathons'],
    achievementDate: null,
    venue: null,
    description: null,
    image: null,
    certificate: null,
    relatedEventId: null,
    detailsUrl: null,
  },
  {
    id: 'shivatech-ideathon-5th-position',
    recordType: 'award',
    eventName: 'Shivatech – Ideathon',
    studentName: null,
    department: null,
    position: '5th Position',
    badgeTier: 'top5',
    recognitionLabel: 'Ideathon Recognition',
    category: 'Ideathons',
    filterCategories: ['Ideathons'],
    achievementDate: null,
    venue: null,
    description: null,
    image: null,
    certificate: null,
    relatedEventId: null,
    detailsUrl: null,
  },
  {
    id: 'kr-mangalam-hackathon-2nd-position',
    recordType: 'award',
    eventName: 'K.R. Mangalam Hackathon',
    studentName: null,
    department: null,
    position: '2nd Position',
    badgeTier: '2nd',
    recognitionLabel: 'Hackathon Recognition',
    category: 'Hackathons',
    filterCategories: ['Hackathons'],
    achievementDate: null,
    venue: null,
    description: null,
    image: null,
    certificate: null,
    relatedEventId: null,
    detailsUrl: null,
  },
  {
    id: 'sports-hackathon-uttarakhand-yuva-mahotsav-top10',
    recordType: 'award',
    eventName: 'Sports Hackathon – Uttarakhand Rajya Yuva Mahotsav 2026',
    studentName: null,
    department: null,
    position: 'Top 10',
    badgeTier: 'top10',
    recognitionLabel: 'Hackathon Recognition',
    category: 'Hackathons',
    filterCategories: ['Hackathons'],
    achievementDate: null,
    venue: null,
    description: null,
    image: null,
    certificate: null,
    relatedEventId: null,
    detailsUrl: null,
  },
];

/**
 * Verified Participation & Technical Exposure records.
 * Kept strictly distinct from competitive wins and awards.
 * @type {StudentAchievement[]}
 */
export const PARTICIPATION_RECORDS = [
  {
    id: 'eat-hackathon-participation',
    recordType: 'participation',
    eventName: 'EAT Hackathon',
    studentName: null,
    department: null,
    position: 'Online Participation',
    badgeTier: 'participation',
    recognitionLabel: 'Hackathon Participation',
    category: 'Hackathons',
    filterCategories: ['Hackathons'],
    achievementDate: null,
    venue: null,
    description: null,
    image: null,
    certificate: null,
    relatedEventId: null,
    detailsUrl: null,
  },
  {
    id: 'iit-mandi-multimodal-ai-hackathon',
    recordType: 'participation',
    eventName: 'IIT Mandi – Online Multimodal AI Hackathon',
    studentName: null,
    department: null,
    position: 'Participated',
    badgeTier: 'participation',
    recognitionLabel: 'AI & Innovation Exposure',
    category: 'AI & Innovation',
    filterCategories: ['AI & Innovation', 'Hackathons'],
    achievementDate: null,
    venue: null,
    description: null,
    image: null,
    certificate: null,
    relatedEventId: null,
    detailsUrl: null,
  },
  {
    id: 'google-devfest-2026',
    recordType: 'participation',
    eventName: 'Google DevFest 2026',
    studentName: null,
    department: null,
    position: 'Attending / Participation',
    badgeTier: 'participation',
    recognitionLabel: 'Technical Exposure & Community Learning',
    category: 'Community & Learning',
    filterCategories: ['Community & Learning'],
    achievementDate: null,
    venue: null,
    description: null,
    image: null,
    certificate: null,
    relatedEventId: null,
    detailsUrl: null,
  },
];

/**
 * Combined unified list derived strictly from the two separate verified collections.
 * @type {StudentAchievement[]}
 */
export const STUDENT_ACHIEVEMENTS = [...AWARDS_AND_RANKINGS, ...PARTICIPATION_RECORDS];

export const hasVerifiedAchievements = () => STUDENT_ACHIEVEMENTS.length > 0;

/**
 * Filters records by main section type ('all' | 'award' | 'participation')
 * and category filter ('All' or one of ACHIEVEMENT_CATEGORIES).
 * @param {{ mainType?: string, category?: string }} [filters]
 * @returns {StudentAchievement[]}
 */
export const getFilteredAchievements = ({ mainType = 'all', category = 'All' } = {}) => {
  return STUDENT_ACHIEVEMENTS.filter((item) => {
    const matchesMain = mainType === 'all' || item.recordType === mainType;
    const itemCategories = item.filterCategories?.length ? item.filterCategories : [item.category];
    const matchesCategory = category === 'All' || itemCategories.includes(category);
    return matchesMain && matchesCategory;
  });
};

/**
 * @param {string} category
 * @returns {StudentAchievement[]}
 */
export const getAchievementsByCategory = (category) =>
  getFilteredAchievements({ mainType: 'all', category });

/**
 * @param {string} eventId
 * @returns {StudentAchievement[]}
 */
export const getAchievementsByEventId = (eventId) =>
  STUDENT_ACHIEVEMENTS.filter((item) => item.relatedEventId === eventId);
