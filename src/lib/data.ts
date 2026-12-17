export interface ProfileData {
  name: string;
  shortName: string;
  initials: string;
  roles: string[];
  primaryTitle: string;
  eyebrow: string;
  heroHeading: string;
  heroIntro: string;
  aboutHeading: string;
  aboutSummary: string;
  aboutSupporting: string;
  degree: string;
  university: string;
  educationYears: string;
  location: string;
  technicalFocus: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  github: string;
  linkedin: string;
  existingPortfolio: string;
  portraitUrl: string;
  contactHeading: string;
  contactSupporting: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
  type: "tool" | "concept";
  color?: string;
  projectsUsed?: string[];
  description?: string;
  proficiency?: string;
  roleBadge?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: SkillItem[];
}

export interface ProjectItem {
  number: string;
  title: string;
  statusOrYear: string;
  type: "Ongoing" | "Completed";
  description: string;
  technologies: string[];
  highlights: string[];
  verifiedUrl?: string;
  image?: string;
  imageAlt?: string;
  imageCredit?: string;
  imageSourceUrl?: string;
  gallery?: { src: string; alt: string }[];
  galleryLabel?: string;
  uiConcept: "assistant" | "event" | "room" | "corporate" | "food" | "career" | "task" | "fashion";
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  description?: string;
}

export interface LeadershipItem {
  organization: string;
  role: string;
  period: string;
  description: string;
}

export interface VolunteeringItem {
  event: string;
  role: string;
  period: string;
  description: string;
}

export const PROFILE: ProfileData = {
  name: "Naganathan Monisha",
  shortName: "Monisha",
  initials: "MN",
  roles: [
    "Frontend Developer",
    "UI/UX Designer",
    "Web Developer",
  ],
  primaryTitle: "Frontend Developer & UI/UX Designer",
  eyebrow: "IT UNDERGRADUATE",
  heroHeading: "Building digital experiences with code, creativity, and curiosity.",
  heroIntro:
    "Hi, I'm Naganathan Monisha. I'm a Frontend Web Developer, UI/UX Designer, and full-stack development enthusiast studying Information and Communication Technology at the University of Vavuniya.",
  aboutHeading: "A little about me.",
  aboutSummary:
    "I am an undergraduate at the University of Vavuniya pursuing a Bachelor of Information and Communication Technology. My interests include frontend web development, UI/UX design, and full-stack development.",
  aboutSupporting:
    "My work bridges user-centered design, robust full-stack engineering, and multidisciplinary exploration. I believe that thoughtful code, empathetic design, and disciplined collaboration turn complex ideas into meaningful software.",
  degree: "Bachelor of Information and Communication Technology",
  university: "University of Vavuniya",
  educationYears: "2025–Present",
  location: "Sri Lanka",
  technicalFocus: "Web development, UI/UX, and AI-related technologies.",
  email: "me.monisha4ugc@gmail.com",
  phone: "+94761514080",
  phoneDisplay: "+94 761514080",
  github: "https://github.com/memonisha4ugc-afk",
  linkedin: "https://www.linkedin.com/in/monisha-naganathan",
  existingPortfolio: "https://thasikaragupathy.github.io/Portfolio",
  portraitUrl: "/hero/portrait.jpg",
  contactHeading: "Let's build something meaningful together.",
  contactSupporting:
    "I'm interested in opportunities to learn, collaborate, and contribute to projects across software development, UI/UX, and emerging technologies.",
};

export const NAV: NavItem[] = [
  { id: "about", label: "About", href: "#about" },
  { id: "skills", label: "Skills", href: "#skills" },
  { id: "projects", label: "Projects", href: "#projects"},
  { id: "experience", label: "Experience", href: "#experience" },
  { id: "contact", label: "Contact", href: "#contact" },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming & Development",
    description: "Core languages and frameworks for responsive client and server development.",
    skills: [
      {
        id: "C++",
        name: "C++",
        category: "Programming & Development",
        type: "tool",
        color: "#00599C",
        roleBadge: "Core Language",
        description: "Object-oriented programming, data structures, algorithms, and computational problem-solving.",},
      {
        id: "javascript",
        name: "JavaScript (ES6+)",
        category: "Programming & Development",
        type: "tool",
        color: "#F7DF1E",
        roleBadge: "Core Language",
        description: "Modern ES6+ syntax, asynchronous programming, Promises, event loops, and DOM manipulation.",
      },
      {
        id: "html",
        name: "HTML5",
        category: "Programming & Development",
        type: "tool",
        color: "#E34F26",
        roleBadge: "Markup",
        description: "Semantic document structuring, modern web standards, and high accessibility compliance.",
      },
      {
        id: "css",
        name: "CSS3",
        category: "Programming & Development",
        type: "tool",
        color: "#1572B6",
        roleBadge: "Styling",
        description: "CSS Grid, Flexbox systems, keyframe animations, and custom typography variables.",
      },
       {
        id: "C#",
        name: "C#",
        category: "Programming & Development",
        type: "tool",
        color: "#F7DF1E",
        roleBadge: "core Language",
        description: "Object-oriented programming, data structures, algorithms, and computational problem-solving.",},
      {
        id: "java",
        name: "Java",
        category: "Programming & Development",
        type: "tool",
        color: "#E76F00",
        roleBadge: "Language",
        description: "Object-oriented software development, enterprise principles, and core computational foundations.",
      },
    ],
  },
  {
    id: "web-db",
    title: "Web & Databases",
    description: "Database architectures, content management, and communication interfaces.",
    skills: [
      {
        id: "mysql",
        name: "MySQL",
        category: "Web & Databases",
        type: "tool",
        color: "#00758F",
        roleBadge: "Relational DB",
        description: "Relational schema modeling, foreign keys, SQL querying, and ACID transaction safety.",
      },
      {
        id: "link to SQL",
        name: "link to SQL",
        category: "Web & Databases",
        type: "tool",
        color: "#FF6C37",
        roleBadge: "API Testing",
        description: "API testing, request simulation, and endpoint validation for RESTful services.",},
    ],
  },
  {
    id: "design",
    title: "UI/UX Design & Creative Tools",
    description: "User research, wireframing, high-fidelity prototypes, and visual assets.",
    skills: [
      {
        id: "figma",
        name: "Figma",
        category: "UI/UX Design & Creative Tools",
        type: "tool",
        color: "#F24E1E",
        roleBadge: "UI/UX Design",
        description: "Interactive prototyping, design systems, auto-layout, wireframes, and UX research (Google UX Certified).",
      },
      {
        id: "canva",
        name: "Canva",
        category: "UI/UX Design & Creative Tools",
        type: "tool",
        color: "#00C4CC",
        roleBadge: "Visual Assets",
        description: "Visual assets, presentation decks, event banners, and promotional graphics.",
      },
    ],
  },
  {
    id: "productivity",
    title: "Software & Productivity",
    description: "Engineering environments and desktop productivity software.",
    skills: [
      {
        id: "visual-studio",
        name: "VS Code / Visual Studio",
        category: "Software & Productivity",
        type: "tool",
        color: "#007ACC",
        roleBadge: "Primary IDE",
        description: "Primary development workspace, TypeScript linting, extensions, debugging, and terminal tools.",
      },
      {
        id: "git",
        name: "GitHub",
        category: "Software & Productivity",
        type: "tool",
        color: "#F05032",
        roleBadge: "Version Control",
        description: "Distributed version control, branch management, collaborative code review, and repository hosting.",
      },
      {
        id: "ms-office",
        name: "Microsoft Office 365",
        category: "Software & Productivity",
        type: "tool",
        color: "#D83B01",
        roleBadge: "Productivity",
        description: "Documentation, technical reporting, data spreadsheets, and executive presentations.",
      },
      {
        id: "Tally prime",
        name: "Tally Prime",
        category: "Software & Productivity",
        type: "tool",
        color: "#F05032",
        roleBadge: "Productivity",
        description: "Accounting, financial reporting, and business management software for SMEs.",},
    ],
  },
  
];

export const PROJECTS: ProjectItem[] = [
  {
    number: "01",
    title: "University Virtual Assistant",
    statusOrYear: "Ongoing",
    type: "Ongoing",
    description:
      "Developing an AI-powered university virtual assistant for students, staff, and prospective applicants. The assistant provides 24/7 answers about admissions, courses, timetables, fees, scholarships, campus services, and university policies using a verified knowledge base.",
    technologies: ["React", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "AI API"],
    highlights: [
      "Natural-language Q&A for admissions, courses, fees, scholarships, and policies",
      "Academic calendar, timetable, deadline, and campus-service lookup",
      "Role-aware responses for students, staff, and visitors",
      "Multilingual English, Sinhala, and Tamil support",
      "Human handoff for unresolved or complex queries",
      "Admin analytics and unanswered-question logging",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80",
        alt: "University students collaborating around a laptop",
      },
      {
        src: "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?auto=format&fit=crop&w=700&q=80",
        alt: "University library with study areas and bookshelves",
      },
      {
        src: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=700&q=80",
        alt: "Laptop displaying a digital support interface",
      },
    ],
    galleryLabel: "Student support & campus resources",
    uiConcept: "assistant",
  },
  {
    number: "02",
    title: "Eventra",
    statusOrYear: "Ongoing",
    type: "Ongoing",
    description:
      "A responsive university event and club management platform where students discover clubs and events, organizers manage campus activities, and coordinators monitor participation in one place.",
    technologies: ["React", "Node.js", "REST API", "SQLite", "Docker Compose"],
    highlights: [
      "Role-based accounts for students, club organizers, coordinators, and administrators",
      "Club submissions, approval workflow, member lists, and join/leave management",
      "Event publishing, registration deadlines, capacity limits, waitlists, and venue conflict checks",
      "Signed QR tickets, camera and student-ID check-in, attendance records, and waitlist promotion",
      "PDF participation certificates with public verification pages",
      "Coordinator analytics, participation charts, CSV exports, and optional SMTP notifications",
    ],
    gallery: [
      {
        src: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80",
        alt: "Students attending a campus event",
      },
      {
        src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=700&q=80",
        alt: "Friends and community members together outdoors",
      },
      {
        src: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=700&q=80",
        alt: "Speaker presenting to an audience at an event",
      },
    ],
    galleryLabel: "Campus events & clubs",
    uiConcept: "event",
  },
  {
    number: "03",
    title: "Portfolio",
    statusOrYear: "2026",
    type: "Completed",
    description:
      "A personal developer portfolio showcasing my projects, technical skills, experience, and achievements through a modern, colorful, and responsive design.",
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Lucide React"],
    highlights: [
      "Showcase projects and technical skills",
      "Modern pastel gradients and glassmorphism UI",
      "Responsive layout for desktop and mobile",
      "Interactive project cards and navigation",
    ],
    image: "https://images.unsplash.com/photo-1756946565798-382eb6bfeda2?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Laptop displaying code on a desk",
    imageSourceUrl: "https://unsplash.com/photos/laptop-displaying-code-on-a-desk-dTmj5aXbKp4",
    uiConcept: "corporate",
  },

];

export const EDUCATION: EducationItem[] = [
  {
    degree: "Bachelor of Information and Communication Technology (Honors)",
    institution: "University of Vavuniya",
    period: "2025–Present",
    description:
      "Undergraduate curriculum emphasizing software engineering, database management, algorithms, web technologies, and computational systems.",
  },
];

export const LEADERSHIP: LeadershipItem[] = [
  {
    organization: "IEEE Student Branch, University of Vavuniya",
    role: "Student Branch Volunteer",
    period: "2024–Present",
    description:
      "Volunteering with the IEEE Student Branch and supporting awareness sessions and student engagements at the University of Vavuniya.",
  },
  {
    organization: "UOV Nexus",
    role: "Organizing Committee Member",
    period: "2025",
    description:
      "Serving on the organizing committee and supporting program coordination with the project team.",
  },
  {
    organization: "Automation Vertex",
    role: "Secretary Team",
    period: "2025",
    description:
      "Supporting the secretary team and coordinating organizational communication and activities.",
  },
  {
    organization: "VanniXtreme 3.0",
    role: "Coordination & Design Team",
    period: "2025",
    description:
      "Contributing to coordination and design activities for the Vavuni Xtreme 3.0 program.",
  },
  {
    organization: "IEEEXtreme 20.0",
    role: "Organizing Committee Member",
    period: "2026",
    description:
      "Supporting organizing committee activities and participation coordination for IEEEXtreme 20.0.",
  },
  {
    organization: "Zero Plastic",
    role: "Community Member",
    period: "2024–Present",
    description:
      "Participating in awareness and community initiatives focused on reducing plastic use.",
  },
];

export const VOLUNTEERING: VolunteeringItem[] = [
  {
    event: "IEEE Student Branch Awareness Session",
    role: "Session Support Volunteer",
    period: "2025",
    description:
      "Supported an IEEE Student Branch awareness session at the University of Vavuniya and helped coordinate participant engagement.",
  },
  {
    event: "2nd International Harmony and Reconciliation Conference (ICHRC)",
    role: "Conference Member",
    period: "2026",
    description:
      "Participated in conference activities and supported organizational collaboration.",
  },
];

