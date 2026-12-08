import {
  BriefcaseBusiness,
  Code2,
  Database,
  GraduationCap,
  LayoutDashboard,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Rocket,
  Settings,
  Sparkles,
  Users
} from "lucide-react";

export const profile = {
  firstName: "Assadavoot",
  lastName: "Anukool",
  availability: "Open to Senior Front-end / Mid Full Stack roles",
  role: "Front-end focused Full Stack Developer",
  summary:
    "7+ years building CRM, loyalty and back-office applications with React, Next.js, TypeScript and Node.js, from requirements through production release.",
  resumeHref: "/resume/Assadavoot-Anukool-Resume.pdf",
  githubHref: "https://github.com/assadavoot",
  stats: [
    { value: "7+ years", label: "Experience" },
    { value: "3", label: "Companies" },
    { value: "Reusable UI Architecture", label: "Development focus", isText: true }
  ]
};

export const navItems = [
  { href: "/", label: "Home", icon: Sparkles },
  { href: "/skills", label: "Skills", icon: Code2 },
  { href: "/experience", label: "Experience", icon: BriefcaseBusiness },
  { href: "/education", label: "Education", icon: GraduationCap },
  { href: "/projects", label: "Projects", icon: LayoutDashboard },
  { href: "/contact", label: "Contact", icon: Mail }
];

export const skills = [
  {
    index: "01",
    area: "Front-end",
    title: "Front-end Development",
    icon: Code2,
    items: ["React.js", "Next.js", "TypeScript", "JavaScript", "HTML5", "CSS3", "Responsive Design"]
  },
  {
    index: "02",
    area: "UI Libraries",
    title: "UI Frameworks & Libraries",
    icon: LayoutDashboard,
    items: ["Ant Design", "Styled Components", "Shopify Polaris", "Formik", "Yup", "Zustand", "Redux"]
  },
  {
    index: "03",
    area: "Back-end",
    title: "Back-end Development",
    icon: Settings,
    items: ["Node.js", "Express.js", "REST API", "API Integration", "Auth Flow"]
  },
  {
    index: "04",
    area: "Tools",
    title: "Database & Dev Tools",
    icon: Database,
    items: ["SQL", "Supabase", "Git", "GitHub", "Postman", "Jira", "Scrum"]
  },
  {
    index: "05",
    area: "Professional",
    title: "Engineering Practices",
    icon: Users,
    items: ["Requirement Analysis", "System Design", "Debugging", "Code Review", "Agile"]
  }
];

export const experiences = [
  {
    period: "May 2023 - Present",
    role: "Research & Development / Front-end Developer",
    company: "Rocket Innovation Co., Ltd.",
    points: [
      "Designed and maintained scalable React / Next.js front-end architecture for loyalty points, CRM, dashboards, and reward management systems.",
      "Built reusable TypeScript UI components, form validation patterns, and shared state logic to improve consistency and reduce duplicated implementation.",
      "Developed back-office features for margin settings, transaction reports, analytics dashboards, and reward configurations.",
      "Integrated REST APIs and external platform services with authentication flows, error handling, and data mapping for production workflows.",
      "Optimized component rendering and API data flow to improve maintainability, performance, and user experience on data-heavy screens.",
      "Owned feature delivery from requirement analysis through release. Collaborated with PMs, SAs, QA, backend teams, and supported production issues."
    ]
  },
  {
    period: "Mar 2020 - May 2023",
    role: "Programmer / Full Stack Developer",
    company: "Natchat Company Limited",
    points: [
      "Developed React.js and Next.js web application pages from UX/UI requirements and technical specifications.",
      "Designed and implemented Node.js / Express REST APIs to support front-end workflows, CRUD features, and business logic.",
      "Integrated front-end applications with APIs, authentication, validation, and database-driven data flows.",
      "Worked with SQL database structures, reporting requirements, and API data models for internal systems.",
      "Fixed bugs, improved existing features, reviewed implementation details, and supported production issue resolution."
    ]
  },
  {
    period: "Sep 2018 - Jan 2020",
    role: "Programmer and Developer",
    company: "JMT Network Services Public Company Limited",
    points: [
      "Collected business requirements from internal users and translated them into system features and operational workflows.",
      "Designed database structures and developed internal web applications to support business processes.",
      "Maintained existing systems, resolved issues, and improved usability, stability, and operational efficiency."
    ]
  }
];

export const education = {
  degree: "Bachelor in Computer Engineering",
  school: "Mahanakorn University of Technology",
  period: "2013 - 2017"
};

export type Project = {
  title: string;
  type: string;
  role: string;
  description: string;
  contribution: string[];
  stack: string[];
  platformStack?: string[];
  caseStudyHref?: string;
  url: string | null;
};

export const projects: Project[] = [
  {
    title: "CRM Rocket Platform",
    caseStudyHref: "/projects/crm-rocket",
    type: "CRM / Loyalty Platform",
    role: "R&D / Front-end Developer",
    description:
      "Built CRM Rocket for loyalty operations: back-office modules for margin settings, transaction reports, reward configuration and internal workflows, plus responsive client flows for point redemption, discounts and rewards.",
    url: null,
    contribution: [
      "React / Next.js architecture, reusable TypeScript components and form validation.",
      "Reward configuration, transaction reports and REST API integration."
    ],
    platformStack: ["Node.js", "Nest.js", "MongoDB"],
    stack: [
      "React.js",
      "Next.js",
      "TypeScript",
      "Zustand",
      "Redux",
      "REST API",
      "Ant Design"
    ]
  },
  {
    title: "GB Wallet",
    type: "Back-Office Platform",
    role: "Back-office Developer",
    description:
      "Built the full Back-Office web system for GB Wallet, including internal operations workflows, dashboard pages and reporting management.",
    url: "https://www.gbwallet.co",
    contribution: [
      "Built the back-office web interface for internal operations.",
      "Developed dashboard pages and reporting management workflows."
    ],
    stack: ["React.js", "Next.js", "Redux", "REST API", "Ant Design"],
    platformStack: ["Node.js", "Express.js", "PostgreSQL", "Docker"]
  },
  {
    title: "Back-office Applications & REST APIs",
    type: "Business Operations",
    role: "Programmer / Full Stack Developer · Natchat",
    caseStudyHref: "/projects/back-office-apis",
    description:
      "Developed React / Next.js applications and Node.js / Express REST APIs for internal workflows, CRUD features and SQL-backed data flows at Natchat.",
    url: null,
    contribution: [
      "Designed and implemented REST APIs for CRUD features and business logic.",
      "Integrated authentication, validation, SQL structures and reporting data models."
    ],
    stack: ["React.js", "Next.js", "Node.js", "Express.js", "REST API", "SQL"]
  },
  {
    title: "Cat Hotel Booking Platform",
    type: "Personal Project with Friend (In Progress)",
    role: "Front-end Developer",
    description:
      "Currently developing a cat hotel booking platform; I handle the front-end for booking flow and core back-office pages.",
    url: null,
    contribution: ["Developing the booking flow and core back-office pages with a friend."],
    stack: ["React.js", "Next.js", "CSS", "API Integration", "Responsive Design"]
  },
  {
    title: "Internal Operations Systems",
    type: "Enterprise Web Apps",
    role: "Programmer / Developer",
    description:
      "Built internal-use web systems for document storage and management, plus dashboard pages for operational and reporting workflows.",
    url: null,
    contribution: [
      "Built internal document storage and management systems.",
      "Developed dashboards for operational and reporting workflows."
    ],
    stack: ["PHP", "CodeIgniter", "SQL Server", "HTML", "CSS", "JavaScript"]
  }
];

export const contact = [
  { label: "GitHub", value: "assadavoot", href: profile.githubHref, icon: Code2 },
  { label: "Phone", value: "080-895-4245", href: "tel:0808954245", icon: Phone },
  { label: "Email", value: "artdeath553@gmail.com", href: "mailto:artdeath553@gmail.com", icon: Mail },
  { label: "Line", value: "art-za132", href: "https://line.me/ti/p/~art-za132", icon: MessageCircle },
  {
    label: "Facebook",
    value: "assadavoot.anukool",
    href: "https://www.facebook.com/assadavoot.anukool",
    icon: Users
  },
  { label: "Location", value: "Min buri / Bangkok, Thailand", href: null, icon: MapPin }
];

export const projectSignals = [
  { label: "Main focus", value: "Back-office, CRM, loyalty and operational tools" },
  { label: "Best fit", value: "Senior Front-end / Mid Full Stack Developer" },
  { label: "Working style", value: "Requirement analysis, reusable components and production support" }
];

export const footer = {
  text: "Built with Next.js + Three.js",
  motto: "Clean Code, Clean Life",
  icon: Rocket
};
