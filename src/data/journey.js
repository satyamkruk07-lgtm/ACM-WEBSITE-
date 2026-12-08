import { getEventById } from './events.js';

/**
 * @typedef {Object} JourneyMilestone
 * @property {string} id
 * @property {string} periodLabel
 * @property {string} monthShort
 * @property {number} year
 * @property {string} milestone
 * @property {string} description
 * @property {boolean} [isEstablishment]
 * @property {string|null} [associatedEvent]
 * @property {string|null} [officialTheme]
 * @property {boolean} [isContinuousSeries]
 * @property {string[]} [monthsCovered]
 * @property {string} eventId
 * @property {string|null} [highlightBadge]
 */

export const JOURNEY_SECTION_META = {
  title: 'Our Journey',
  tagline: 'Building a Community. Inspiring Innovation. Creating Impact.',
  establishedLabel: 'February 2026',
  periodCovered: 'February 2026 – November 2026',
};

/** @type {JourneyMilestone[]} */
export const JOURNEY_MILESTONES = [
  {
    id: 'february-2026',
    periodLabel: 'February 2026',
    monthShort: 'Feb 2026',
    year: 2026,
    milestone: 'The Beginning – ACM Student Chapter Established',
    description:
      'February 2026 marked the beginning of ACM Shivalik Student Chapter. With a vision to encourage technical learning, innovation, collaboration and professional development, the chapter began its journey of bringing students together through technology-driven initiatives.',
    isEstablishment: true,
    associatedEvent: '12-Hour Hackathon',
    officialTheme: null,
    isContinuousSeries: false,
    monthsCovered: ['February'],
    eventId: '12-hour-hackathon',
    highlightBadge: 'Chapter Established • Founding Milestone',
  },
  {
    id: 'april-2026',
    periodLabel: 'April 2026',
    monthShort: 'Apr 2026',
    year: 2026,
    milestone: 'HackNation 1.0',
    description:
      'HackNation 1.0 marked an important step in promoting innovation and collaborative problem-solving. Bringing the spirit of hackathons to the student community, the initiative encouraged participants to explore creative ideas and develop technology-driven solutions.',
    isEstablishment: false,
    associatedEvent: 'HackNation 1.0',
    officialTheme: 'Innovate with AI. Build for Bharat. Impact the Future.',
    isContinuousSeries: false,
    monthsCovered: ['April'],
    eventId: 'hacknation-1-0',
    highlightBadge: 'Flagship Hackathon',
  },
  {
    id: 'june-august-2026',
    periodLabel: 'June – August 2026',
    monthShort: 'Jun–Aug 2026',
    year: 2026,
    milestone: 'AI & Data Analytics Workshop Series',
    description:
      'A dedicated learning initiative focused on Artificial Intelligence and Data Analytics. The workshop series aimed to introduce students to emerging technologies, analytical thinking and their potential applications in the modern digital world.',
    isEstablishment: false,
    associatedEvent: 'Workshop on AI & Data Analytics',
    officialTheme: null,
    isContinuousSeries: true,
    monthsCovered: ['June', 'July', 'August'],
    eventId: 'ai-data-analytics-workshop-series',
    highlightBadge: '3-Month Continuous Series',
  },
  {
    id: 'october-2026',
    periodLabel: 'October 2026',
    monthShort: 'Oct 2026',
    year: 2026,
    milestone: 'Shivatech & Startup Conclave',
    description:
      'An important technology and innovation milestone featuring technical initiatives and startup-oriented engagement. The initiative celebrates creativity, technological exploration, collaboration and entrepreneurial thinking among students.',
    isEstablishment: false,
    associatedEvent: 'Shivatech & Startup Conclave',
    officialTheme: null,
    isContinuousSeries: false,
    monthsCovered: ['October'],
    eventId: 'shivatech-startup-conclave',
    highlightBadge: 'Tech & Startup Initiative',
  },
  {
    id: 'november-2026',
    periodLabel: 'November 2026',
    monthShort: 'Nov 2026',
    year: 2026,
    milestone: 'International Conference',
    description:
      'An important academic milestone in the journey of ACM Shivalik, highlighting research, knowledge exchange and engagement with developments in computing and emerging technologies.',
    isEstablishment: false,
    associatedEvent: 'International Conference',
    officialTheme: null,
    isContinuousSeries: false,
    monthsCovered: ['November'],
    eventId: 'international-conference',
    highlightBadge: 'Academic Milestone',
  },
];

/**
 * Returns journey milestones hydrated with their linked event visual preview (if verified photos exist).
 */
export const getHydratedJourneyMilestones = () =>
  JOURNEY_MILESTONES.map((item) => {
    const linkedEvent = getEventById(item.eventId);
    const previewImage = linkedEvent?.images?.[0] || null;
    return {
      ...item,
      linkedEvent,
      previewImage,
      photoCount: linkedEvent?.images?.length || 0,
    };
  });
