// All portfolio content lives here. Edit this file only — pages read from it.
// Everything marked "SAMPLE" is placeholder text: replace it with your real details.

export const profile = {
  name: "PAVITHRA AJITH",
  role: "CSE Student · 2nd Year",
  tagline:
    "I build clean, responsive web apps and enjoy turning ideas into working software.",
  summary:
    "Second-year Computer Science Engineering student at Sahyadri College of Engineering and Management, focused on web development and problem solving. I work with C/C++, JavaScript and React, and I'm currently building projects with Next.js.",
  email: "pavithraa0989@gmail.com", // SAMPLE
  location: "India",
  resumeUrl: "#", // SAMPLE: put your resume PDF in /public and use "/resume.pdf"
  socials: {
    github: "https://github.com/pavvtr",
    linkedin: "https://www.linkedin.com/in/pavithra-ajith-022452374/", // SAMPLE
  },
};

export const about = {
  paragraphs: [
    "I'm a second-year CSE student who likes understanding how things work under the hood. I started with C/C++ and data structures, then moved into web development with HTML, CSS, JavaScript and React.",
    "I like building things end to end: designing the UI, structuring components, and shipping to production. I practise problem solving on CodeChef and keep my work on GitHub.",
  ],
  interests: [
    "Web development",
    "Problem solving",
    "Digital art",
    "Open source",
    "Hackathons",
  ],
  goals: [
    "Land a software internship and learn from real production code.",
    "Get strong at data structures, algorithms and system design.",
    "Build and ship a full-stack project used by real people.",
  ],
  education: [
    {
      title: "B.E. in Computer Science & Engineering",
      place: "Sahyadri College of Engineering and Management", // SAMPLE
      period: "2025 – 2029", // SAMPLE
      note: "Currently in 2nd year. Coursework: Programming, Data Structures, Web Development.",
    },
  ],
};

export const projects = [
  {
    title: "Portfolio Website",
    description:
      "This responsive portfolio built with Next.js, reusable components, theme switching and a validated contact form.",
    tech: ["Next.js", "React", "CSS", "Lucide"],
    github: "https://github.com/pavvtr/personal-portfolio", // SAMPLE
    demo: "https://your-portfolio.vercel.app", // SAMPLE
  },
  {
    title: "Task Manager App",
    description:
      "A to-do app with add, edit, delete and filter features, with data persisted in localStorage.", // SAMPLE
    tech: ["JavaScript", "React", "CSS"],
    github: "https://github.com/pavvtr/task-manager", // SAMPLE
    demo: "",
  },
  {
    title: "DSA Practice Tracker",
    description:
      "A C++ collection of solved problems grouped by topic, with notes on approach and complexity.", // SAMPLE
    tech: ["C++", "Algorithms", "Git"],
    github: "https://github.com/pavvtr/dsa-practice", // SAMPLE
    demo: "",
  },
  {
    title: "Weather Dashboard",
    description:
      "Search any city and view current weather and a short forecast using a public weather API.", // SAMPLE
    tech: ["JavaScript", "REST API", "HTML", "CSS"],
    github: "https://github.com/pavvtr/weather-dashboard", // SAMPLE
    demo: "https://your-weather-app.vercel.app", // SAMPLE
  },
];

export const experience = [
  {
    role: "Web Development Intern", // SAMPLE
    org: "Company / Organisation Name",
    period: "Jun 2026 – Aug 2026",
    points: [
      "Built responsive UI components in React and fixed cross-browser layout issues.",
      "Collaborated using Git and GitHub pull requests.",
    ],
  },
  {
    role: "Member, Coding Club", // SAMPLE
    org: "Your College",
    period: "2025 – Present",
    points: [
      "Participate in weekly contests and peer code reviews.",
      "Help first-year students get started with programming.",
    ],
  },
];

export const skills = [
  {
    category: "Languages",
    items: ["C", "C++", "JavaScript", "HTML", "CSS"],
  },
  {
    category: "Frameworks & Libraries",
    items: ["React", "Next.js", "Lucide React"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "VS Code", "Vercel", "CodeChef"],
  },
  {
    category: "Core CS",
    items: ["Data Structures", "Algorithms", "OOP", "DBMS basics"],
  },
];

export const achievements = [
  {
    type: "Certification",
    title: "Web Development Certification", // SAMPLE
    issuer: "Issuing Platform",
    date: "2026",
  },
  {
    type: "Hackathon",
    title: "Participant, College Hackathon", // SAMPLE
    issuer: "Your College",
    date: "2026",
  },
  {
    type: "Award",
    title: "Top Performer in Programming Lab", // SAMPLE
    issuer: "Department of CSE",
    date: "2026",
  },
];
