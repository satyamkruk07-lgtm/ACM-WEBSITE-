/**
 * @typedef {Object} EventImage
 * @property {string} id
 * @property {string} src
 * @property {string} alt
 * @property {string} caption
 * @property {string} [tag]
 */

/**
 * @typedef {Object} ChapterEvent
 * @property {string} id
 * @property {string} number
 * @property {string} title
 * @property {string} month
 * @property {number} year
 * @property {string} periodLabel
 * @property {string|null} date
 * @property {string} category
 * @property {string|null} [theme]
 * @property {string} description
 * @property {string[]} objectives
 * @property {string[]} highlights
 * @property {EventImage[]} images
 * @property {string|null} venue
 * @property {string[]|null} organizers
 * @property {string[]|null} winners
 * @property {'completed'|'upcoming'|'ongoing'} status
 * @property {boolean} [featured]
 * @property {boolean} [isContinuousSeries]
 * @property {number} [durationMonths]
 * @property {string|null} [externalLink]
 * @property {string|null} [externalLinkLabel]
 */

export const CHAPTER_INFO = {
  name: 'ACM Student Chapter – Shivalik College of Engineering',
  shortName: 'ACM Shivalik',
  institution: 'Shivalik College of Engineering',
  location: 'Dehradun, Uttarakhand, India',
  establishedMonth: 'February',
  establishedYear: 2026,
  establishedLabel: 'February 2026',
  journeyPeriod: 'February – November 2026',
  journeyTagline: 'Building a Community. Inspiring Innovation. Creating Impact.',
  heroHeadline: 'Empowering Minds. Advancing Computing. Creating Impact.',
  heroSupportingText:
    'Welcome to the ACM Student Chapter of Shivalik College of Engineering – a community driven by curiosity, collaboration and innovation.',
};

/** @type {ChapterEvent[]} */
export const EVENTS = [
  {
    id: '12-hour-hackathon',
    number: '01',
    title: '12-Hour Hackathon',
    month: 'February',
    year: 2026,
    periodLabel: 'February 2026',
    date: null,
    category: 'Hackathon',
    theme: null,
    description:
      "An intensive 12-hour collaborative hackathon encouraging students to explore creative ideas, collaborate in teams and develop technology-driven solutions. The initiative reflects ACM Shivalik's commitment to practical learning, innovation and problem-solving.",
    objectives: [
      'Encourage students to explore creative ideas and practical engineering concepts.',
      'Foster team-based collaboration and cross-disciplinary problem-solving.',
      'Transform concepts into working technology-driven prototypes within 12 hours.',
    ],
    highlights: [
      'Inaugural chapter initiative aligned with ACM Shivalik’s establishment in February 2026.',
      'Focused 12-hour collaborative coding and solution-building format.',
      'Grounded in practical learning, innovation and student collaboration.',
    ],
    images: [],
    venue: null,
    organizers: null,
    winners: null,
    status: 'completed',
    featured: true,
    externalLink: null,
    externalLinkLabel: null,
  },
  {
    id: 'hacknation-1-0',
    number: '02',
    title: 'HackNation 1.0',
    month: 'April',
    year: 2026,
    periodLabel: 'April 2026',
    date: null,
    category: 'Flagship Hackathon',
    theme: 'Innovate with AI. Build for Bharat. Impact the Future.',
    description:
      'HackNation 1.0 celebrated innovation, creativity and teamwork through a technology-focused hackathon experience. Participants were encouraged to explore AI-driven concepts, address real-world challenges and transform ideas into meaningful solutions.',
    objectives: [
      'Encourage students to explore AI-driven concepts for real-world challenges.',
      'Celebrate innovation, creativity and collaborative teamwork in computing.',
      'Empower participating teams to transform ideas into meaningful prototypes.',
    ],
    highlights: [
      'Flagship Hackathon of ACM Shivalik Student Chapter.',
      'Official Theme: "Innovate with AI. Build for Bharat. Impact the Future."',
      'Opening ceremony, live mentorship rounds, hardware & software demonstrations and judge felicitations.',
    ],
    images: [
      {
        id: 'hn1-opening',
        src: '/hacknation/DSC04440.JPG',
        alt: 'Inaugural lamp lighting ceremony at HackNation 1.0 with faculty and ACM Shivalik members',
        caption: 'Inaugural lamp lighting ceremony welcoming participants to HackNation 1.0.',
        tag: 'Opening Ceremony',
      },
      {
        id: 'hn1-mentorship-1',
        src: '/hacknation/DSC04481.JPG',
        alt: 'Faculty mentors interacting with a student team at their hackathon table during HackNation 1.0',
        caption: 'Faculty and mentors reviewing early solution architectures with participating teams.',
        tag: 'Mentorship',
      },
      {
        id: 'hn1-mentorship-2',
        src: '/hacknation/DSC04484.JPG',
        alt: 'Participants explaining their prototype hardware and software to mentors during HackNation 1.0',
        caption: 'Collaborative ideation and live technical guidance during the build phase.',
        tag: 'Build Sprint',
      },
      {
        id: 'hn1-teamwork',
        src: '/hacknation/DSC04492.JPG',
        alt: 'Student team collaborating around laptops with a mentor during HackNation 1.0',
        caption: 'Teams iterating on code, user flows and implementation strategies.',
        tag: 'Collaboration',
      },
      {
        id: 'hn1-demo-1',
        src: '/hacknation/DSC04530.JPG',
        alt: 'Team members presenting their project setup at HackNation 1.0',
        caption: 'Participating team presenting their project work at the demo station.',
        tag: 'Project Showcase',
      },
      {
        id: 'hn1-demo-2',
        src: '/hacknation/DSC04607.JPG',
        alt: 'Student demonstrating a wearable prototype to evaluators at HackNation 1.0',
        caption: 'Live prototype evaluation with hands-on hardware demonstration to judges.',
        tag: 'Prototype Evaluation',
      },
      {
        id: 'hn1-demo-3',
        src: '/hacknation/DSC04664.JPG',
        alt: 'Team discussing technical implementation with reviewers at HackNation 1.0',
        caption: 'Detailed technical walkthrough during judging and mentorship review.',
        tag: 'Technical Review',
      },
      {
        id: 'hn1-judges-1',
        src: '/hacknation/DSC04722.JPG',
        alt: 'HackNation 1.0 organizers honoring a judge with a memento on stage',
        caption: 'Felicitating jury members for guiding and evaluating student innovators.',
        tag: 'Judge Felicitation',
      },
      {
        id: 'hn1-judges-2',
        src: '/hacknation/DSC04727.JPG',
        alt: 'Presentation of appreciation plaque to a HackNation 1.0 judge in front of the event backdrop',
        caption: 'Honoring judges on stage beneath the HackNation 1.0 theme backdrop.',
        tag: 'Appreciation',
      },
      {
        id: 'hn1-closing',
        src: '/hacknation/DSC04753.JPG',
        alt: 'Award ceremony on stage at HackNation 1.0 with trophy and winners felicitation',
        caption: 'Closing ceremony and prize felicitation celebrating innovation and teamwork.',
        tag: 'Closing Ceremony',
      },
    ],
    venue: null,
    organizers: null,
    winners: null,
    status: 'completed',
    featured: true,
    externalLink: null,
    externalLinkLabel: null,
  },
  {
    id: 'ai-data-analytics-workshop-series',
    number: '03',
    title: 'Workshop on AI & Data Analytics',
    month: 'June – August',
    year: 2026,
    periodLabel: 'June – August 2026',
    date: null,
    isContinuousSeries: true,
    durationMonths: 3,
    category: 'Workshop Series',
    theme: null,
    description:
      "A learning initiative dedicated to Artificial Intelligence and Data Analytics, encouraging students to explore emerging technologies and understand their relevance in today's digital ecosystem.",
    objectives: [
      'Introduce students to foundational concepts in Artificial Intelligence and Data Analytics.',
      'Cultivate analytical thinking and structured problem-solving with data.',
      'Demonstrate how emerging AI and analytics tools apply to the modern digital ecosystem.',
    ],
    highlights: [
      'Continuous three-month workshop series spanning June, July and August 2026.',
      'Dedicated technical learning track focused on Artificial Intelligence and Data Analytics.',
      'Built sustained analytical fluency across the summer semester.',
    ],
    images: [],
    venue: null,
    organizers: null,
    winners: null,
    status: 'completed',
    featured: true,
    externalLink: null,
    externalLinkLabel: null,
  },
  {
    id: 'shivatech-startup-conclave',
    number: '04',
    title: 'Shivatech & Startup Conclave',
    month: 'October',
    year: 2026,
    periodLabel: 'October 2026',
    date: null,
    category: 'Technology Festival & Startup Initiative',
    theme: null,
    description:
      'A platform celebrating technical creativity, innovation and entrepreneurial thinking. The initiative brings technology-focused activities and startup-oriented ideas into the student ecosystem.',
    objectives: [
      'Celebrate technical creativity, exploration and student innovation.',
      'Cultivate entrepreneurial thinking and startup-oriented engagement on campus.',
      'Bridge technology-focused activities with real-world venture ideation.',
    ],
    highlights: [
      'Combined Technology Festival and Startup Initiative held in October 2026.',
      'Encouraged startup-oriented thinking alongside technical exploration.',
      'Featured Shivatech 2026 digital portal integration.',
    ],
    images: [
      {
        id: 'shivatech-2026-banner',
        src: '/hacknation_upcoming.jpeg',
        alt: 'Shivatech 2026 visual featuring Shivalik University and ACM Student Chapter emblem',
        caption: 'Shivatech 2026 – Rise, Create, Innovate (October 2026).',
        tag: 'Event Visual',
      },
    ],
    venue: null,
    organizers: null,
    winners: null,
    status: 'completed',
    featured: true,
    externalLink: 'https://shivatech2026.vercel.app/',
    externalLinkLabel: 'Visit Shivatech 2026 Portal',
  },
  {
    id: 'international-conference',
    number: '05',
    title: 'International Conference',
    month: 'November',
    year: 2026,
    periodLabel: 'November 2026',
    date: null,
    category: 'Academic Conference',
    theme: null,
    description:
      'An academic initiative emphasizing research, knowledge exchange and discussions around evolving developments in technology and computing.',
    objectives: [
      'Encourage scholarly engagement and academic research culture within ACM Shivalik.',
      'Support structured knowledge exchange across computing disciplines.',
      'Highlight evolving developments in technology and emerging computing fields.',
    ],
    highlights: [
      'Academic Conference milestone in November 2026.',
      'Focused on computing research, knowledge exchange and emerging technologies.',
      'Represents the academic culmination of ACM Shivalik’s 2026 milestones.',
    ],
    images: [],
    venue: null,
    organizers: null,
    winners: null,
    status: 'completed',
    featured: true,
    externalLink: null,
    externalLinkLabel: null,
  },
];

/**
 * Upcoming events list (kept compatible with /upcoming-events and EventPopup).
 * Populate this array when new verified future chapter events are scheduled.
 * @type {Array<Object>}
 */
export const UPCOMING_EVENTS = [];

export const FEATURED_EVENTS = EVENTS.filter((event) => event.featured);

export const EVENT_CATEGORIES = ['All', ...new Set(EVENTS.map((event) => event.category))];

/**
 * Look up an official event by its URL slug/id.
 * @param {string} id
 * @returns {ChapterEvent | undefined}
 */
export const getEventById = (id) => EVENTS.find((event) => event.id === id);

/**
 * Return previous and next chronological events for seamless detail-page navigation.
 * @param {string} id
 * @returns {{ prev: ChapterEvent | null, next: ChapterEvent | null }}
 */
export const getAdjacentEvents = (id) => {
  const index = EVENTS.findIndex((event) => event.id === id);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? EVENTS[index - 1] : null,
    next: index < EVENTS.length - 1 ? EVENTS[index + 1] : null,
  };
};
