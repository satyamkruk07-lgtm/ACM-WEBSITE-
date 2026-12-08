/**
 * Centralized team & chapter leadership data for ACM Student Chapter – Shivalik College of Engineering.
 */

export const FACULTY_COORDINATORS = [
  {
    id: 1,
    name: 'Er. Kshitij Jain',
    designation: 'ACM Faculty Coordinator',
    department: 'Department of Computer Science & Engineering',
    image: '/kshitij-jain.jpeg',
    featuredQuote:
      'Our ACM Student Chapter is a vibrant ecosystem where curiosity meets innovation. I am incredibly proud of the dedication our students show in exploring emerging technologies and building solutions that matter. We strive to create leaders who will shape the digital future.',
    linkedin: null,
    mail: null,
  },
  {
    id: 2,
    name: 'Dr. Santosh Joshi',
    designation: 'Faculty Coordinator',
    department: 'Shivalik College of Engineering',
    image: 'https://shivalikcollege.edu.in/wp-content/uploads/2023/11/Santosh-JoshI.jpg',
    linkedin: null,
    mail: null,
  },
  {
    id: 3,
    name: 'Ms. Shivali Pundir',
    designation: 'Faculty Coordinator',
    department: 'Shivalik College of Engineering',
    image: '/shivali.jpeg',
    linkedin: null,
    mail: null,
  },
];

export const STUDENT_COORDINATORS = [
  {
    id: 1,
    name: 'Rifat Parvez',
    designation: 'Chairperson',
    image: '/rifat.jpeg',
    executiveBoard: true,
    linkedin: null,
    mail: null,
  },
  {
    id: 2,
    name: 'Shivam Kumar',
    designation: 'Vice Chairperson',
    image: '/shivam.jpeg',
    executiveBoard: true,
    linkedin: null,
    mail: null,
  },
  {
    id: 3,
    name: 'Aman Bhardwaj',
    designation: 'Treasurer',
    image: '/aman_b.jpeg',
    executiveBoard: true,
    linkedin: null,
    mail: null,
  },
  {
    id: 4,
    name: 'Gaurav Kumar',
    designation: 'Secretary',
    image: '/gaurav.jpeg',
    executiveBoard: true,
    linkedin: null,
    mail: null,
  },
  {
    id: 5,
    name: 'Kumar Satyam',
    designation: 'Graphic Head',
    image: '/kumar_satyam_new.jpeg',
    teamPageImage: '/kumar_satyam.jpeg',
    objectPosition: 'object-[center_15%]',
    executiveBoard: true,
    linkedin: null,
    mail: null,
  },
  {
    id: 6,
    name: 'Prashant Sekhar',
    designation: 'C.A Lead',
    image: '/prashant.jpeg',
    executiveBoard: false,
    linkedin: null,
    mail: null,
  },
  {
    id: 7,
    name: 'Ishant',
    designation: 'C.R Head',
    image: '/ishant.jpeg',
    executiveBoard: false,
    linkedin: null,
    mail: null,
  },
  {
    id: 8,
    name: 'Himanshu Kumar',
    designation: 'Media Head',
    image: '/himanshu.jpeg',
    executiveBoard: false,
    linkedin: null,
    mail: null,
  },
  {
    id: 9,
    name: 'Priyanjali',
    designation: 'Vice Media Head',
    image: '/priyanjali.jpeg',
    executiveBoard: false,
    linkedin: null,
    mail: null,
  },
  {
    id: 10,
    name: 'Shubham Shah',
    designation: 'ACM Member',
    image: '/shubham.jpeg',
    executiveBoard: false,
    linkedin: null,
    mail: null,
  },
  {
    id: 11,
    name: 'Prachi Rawat',
    designation: 'ACM Member',
    image: '/prachi.jpeg',
    executiveBoard: false,
    linkedin: null,
    mail: null,
  },
  {
    id: 12,
    name: 'Srishti Raj',
    designation: 'ACM Member',
    image: '/srishti.jpeg',
    executiveBoard: false,
    linkedin: null,
    mail: null,
  },
];

export const EXECUTIVE_BOARD = STUDENT_COORDINATORS.filter((member) => member.executiveBoard);

export const CHAPTER_DOMAINS = [
  {
    id: 'tech',
    label: 'Technical',
    focusTag: 'Engineering & Problem Solving',
    color: '#38BDF8',
    angle: -90,
    overview:
      'Building the digital initiatives of ACM Shivalik, supporting hackathons, coding sprints and practical software development.',
    focusLabel: 'Hackathons & Software',
  },
  {
    id: 'research',
    label: 'Research',
    focusTag: 'AI, Data & Academic Inquiry',
    color: '#10B981',
    angle: -18,
    overview:
      'Exploring Artificial Intelligence, Data Analytics and computing research through workshops and scholarly discussions.',
    focusLabel: 'AI & Data Analytics',
  },
  {
    id: 'design',
    label: 'Design',
    focusTag: 'Visual & Digital Experience',
    color: '#8B5CF6',
    angle: 54,
    overview:
      'Crafting clean visual identities, event branding and intuitive digital experiences across ACM Shivalik initiatives.',
    focusLabel: 'UI/UX & Visual Brand',
  },
  {
    id: 'content',
    label: 'Content',
    focusTag: 'Communication & Documentation',
    color: '#EC4899',
    angle: 126,
    overview:
      'Documenting chapter milestones, articulating technical themes and connecting students with chapter programs.',
    focusLabel: 'Editorial & Media',
  },
  {
    id: 'innovation',
    label: 'Innovation',
    focusTag: 'Ideation & Startup Thinking',
    color: '#F43F5E',
    angle: 198,
    overview:
      'Encouraging creative exploration, hackathon prototyping and startup-oriented thinking across the student ecosystem.',
    focusLabel: 'Ventures & Prototypes',
  },
];
