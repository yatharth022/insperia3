export const REGISTER_URL = "https://tpc-ticketing-system.vercel.app/";

// Upcoming symposium date for live countdown display
export const EVENT_DATE = new Date("2027-01-13T13:00:00+05:30");

export const NAV_LINKS = [
  { href: "#inspiria", label: "Home" },
  { href: "#schedule", label: "Schedule" },
  { href: "#testimonials", label: "Testimonials" },
];

export const SCHEDULE_TABS = [
  { id: "inspiria", label: "INSPIRIA 6.0" },
  { id: "speaker", label: "SPEAKER" },
  { id: "gallery", label: "IMAGE GALLERY" },
  { id: "about", label: "ABOUT TPC-PCE" },
];

export const OVERVIEW_DATA = {
  title: "Welcome to Inspiria 6.0",
  subtitle: "Flagship Techno-Management Symposium of TPC-PCE",
  description:
    "Inspiria 6.0, the flagship event of TPC-PCE, is designed to equip students with the essential skills and knowledge needed to tackle real-world challenges. By blending industry insights with interactive sessions, the event features expert-led talks and engaging activities that enhance practical understanding. Its primary aim is to cultivate the right mindset, deepen industry awareness, and seamlessly bridge academic learning with real-world experience.",
  pillars: [
    {
      step: "01",
      tag: "Threshold",
      title: "Citadel Arrival & Vision",
      detail:
        "Stepping into TPC-PCE’s flagship symposium built to align engineering ambition with industry reality.",
    },
    {
      step: "02",
      tag: "Keynote • 2:00 PM",
      title: "Industry Foresight",
      detail:
        "Expert-led insights into AI, GenAI, and data-driven enterprise systems by Mr. Pramod Baviskar.",
    },
    {
      step: "03",
      tag: "Interaction",
      title: "Practical Synergy",
      detail:
        "Engaging dialogue and interactive sessions transforming academic concepts into applied capability.",
    },
    {
      step: "04",
      tag: "PCE Auditorium",
      title: "Career Sovereignty",
      detail:
        "Cultivating a sharp, future-ready mindset at Pillai College of Engineering, New Panvel.",
    },
  ],
};

export const SPEAKER_DATA = {
  name: "Mr. Pramod Baviskar",
  role: "AI Data Science Analyst at Accenture Strategy & Consulting",
  image: "/images/speaker.jpg",
  tags: ["Keynote Speaker", "Industry Expert"],
  sessionTitle: "The Blueprint for your Future",
  bio: "Specializing in AI, GenAI and data-driven systems, his professional journey reflects the evolving demands of today’s tech industry. An AI Data Science Analyst at Accenture Strategy & Consulting, Mr. Pramod Baviskar brings practical clarity on how emerging technologies reshape modern engineering careers.",
  time: "2:00 PM – 4:00 PM",
  venue: "Auditorium, Pillai College of Engineering, New Panvel",
  queries: [
    { name: "Atharv Gunjal", phone: "8779261491" },
    { name: "Jidnyasa Chimane", phone: "9769498575" },
  ],
};

export const GALLERY_IMAGES = [
  { src: "/images/gallery-1.jpg", alt: "Inspiria Keynote Stage" },
  { src: "/images/gallery-2.jpg", alt: "Pillai College Auditorium Crowd" },
  { src: "/images/gallery-3.jpg", alt: "Interactive Symposium Session" },
  { src: "/images/gallery-4.jpg", alt: "Speaker Engagement at Inspiria" },
  { src: "/images/gallery-5.jpg", alt: "Student Participation & Dialogue" },
  { src: "/images/gallery-6.jpg", alt: "TPC-PCE Event Highlights" },
];

export const ABOUT_TPC_DATA = {
  title: "About TPC-PCE",
  image: "/images/about-tpc-group.jpg",
  description:
    'The Training and Placement Committee (TPC) serves as a robust bridge between academic learning and professional excellence. Managed with a vision to nurture "industry-ready" graduates, the committee operates as an integrated ecosystem that handles everything from skill development to corporate recruitment. TPC ensures that every eligible student has the platform to launch a successful career. Its commitment to holistic development makes it the cornerstone of the institution’s success in the competitive engineering landscape.',
};

export const TESTIMONIALS = [
  {
    quote:
      "Inspiria gave me clarity, not just motivation. It showed me exactly how to bridge the gap between academics and the real corporate world.",
    name: "SHRAVANI KUMBHAR",
    branch: "BE/EXTC",
  },
  {
    quote:
      "I came for the certificate, but stayed for the experience. Met real mentors and made connections that actually matter.",
    name: "YASH RAIKAR",
    branch: "BE/IT",
  },
  {
    quote:
      "Inspiria 4.0 felt more like a tech conference than a college event. Everything, from speakers to execution, was top class.",
    name: "TANISH RAJWAR",
    branch: "BE/IT",
  },
];

export const FOOTER_LINKS = {
  logo: "/images/tpc-pce.png",
  tpcHome: "https://tpc.pce.ac.in/",
  links: [
    { label: "Home", href: "https://tpc.pce.ac.in/" },
    { label: "About", href: "https://tpc.pce.ac.in/about" },
    { label: "Events", href: "https://tpc.pce.ac.in/events" },
    { label: "Contact", href: "https://tpc.pce.ac.in/contact" },
  ],
  team: [
    { label: "Committee", href: "https://tpc.pce.ac.in/team" },
    { label: "Faculty", href: "https://tpc.pce.ac.in/team" },
  ],
  otherServices: [
    { label: "LinkTree", href: "https://linktr.ee/TPCPCE" },
    { label: "PCE", href: "https://www.pce.ac.in/" },
    { label: "Social-Media", href: "https://www.instagram.com/tpc.pce/" },
  ],
  contact: {
    phones: ["022-27456100", "022-27482400"],
    email: "studenttpc@mes.ac.in",
  },
  socials: {
    instagram: "https://www.instagram.com/tpc.pce/",
    facebook: "https://www.facebook.com/tpc.pce",
    linkedin: "https://www.linkedin.com/company/tpc-pce",
  },
};
