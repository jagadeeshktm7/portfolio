// ============================================================
// portfolioData.js — this for Jagadeeshwaran
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Jagadeeshwaran M",
  firstName: "Jagadeeshwaran M",
  brandName: "Jagadeeshwaran M",
  title: "MERN Stack Developer",
  location: "Chennai,Tamilnadu, India",
  phone: "+91 93608-51614",
  emails: {
    primary: "jagadeeshktm7@gmail.com",
    secondary: "balaktm7@gmail.com",
  },
  summary:
    "Aspiring software engineer and 3rd-year B.Tech Computer Science student, building full-stack applications with the MERN stack. Interested in AI/ML and robotics, with hands-on project experience in authentication systems, dashboards, and hackathon builds.",
  resumeUrl: "/Jagadeeshwaran_M_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/jagadeeshktm7",
  linkedin: "https://www.linkedin.com/in/jagadeeshwaran-m-52146b330/",
  //instagram: ,
};

export const heroContent = {
  greeting: "Hi, I'm Jagadeeshwaran",
  titleHighlight: "Full Stack Developer",
  subtitle:
    "I build full-stack web applications using the MERN stack, with a growing focus on AI/ML and robotics.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:jagadeeshktm7@gmail.com?subject=Hiring Inquiry – Portfolio&body=Hello Jagadeeshwaran,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Jagadeeshwaran_M_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Jagadeeshwaran M</span>, a Final year B.Tech Computer Science student, dedicated to building clean, functional, and scalable full-stack applications while exploring AI/ML and robotics.`,
  techStack: [ "MERN Stack","Python", "My Sql",],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, hands-on approach to turn ideas into working full-stack applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals, user requirements, and technical constraints to lay a solid foundation for the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Planning clean architecture and intuitive interfaces that make the final product easy and pleasant to use.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building responsive frontends and reliable backends using the MERN stack and modern best practices.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Testing thoroughly and shipping working applications, with room for ongoing improvement.",
    },
  ],
  endText: "Ready to ship!",
};

// Brand New Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Python", level: 82 },
        { name: "JavaScript", level: 78 },
        { name: "Java", level: 68 },
      ]
    },
    {
      title: "Full Stack [ Mern ]",
      skills: [
       { name: "React", level: 65 },
        { name: "Node.js", level: 65 },
        { name: "Express.js", level: 65 },
        { name: "HTML", level: 85 },
        { name: "CSS", level: 80 },
      ]
    },
    {
      title: "Backend",
      skills: [
        { name: "REST APIs", level: 65 },
        { name: "FastAPI", level: 55 },
        { name: "JWT Authentication", level: 48 }
        
      ]
    },
    {
      title: "Databases",
      skills: [
        { name: "MongoDB", level: 88 },
        { name: "MySQL", level: 85 },
        { name: "Firebase", level: 80 }
      ]
    },
    {
      title: "Tools & Automation",
      skills: [
        { name: "Git & GitHub", level: 90 },
        { name: "Adobe Photoshop", level: 90 },
        { name: "VS Code", level: 95 },
        { name: "Postman", level: 88 },
        { name: "MongoDB Compass", level: 85 },
        { name: "Antigravity", level: 80 },
      ]
    },
    {
      title: "Computer Science Concepts",
      skills: [
        { name: "Data Structures", level: 88 },
        { name: "Algorithms", level: 85 },
        { name: "DBMS", level: 86 },
        { name: "OOP", level: 90 },
        { name: "Software Engineering", level: 84 }
      ]
    }
  ]
};
// Brand New Leadership Data
export const leadershipList = [
  {
    title: "Poster & Banner Design – Auristra '26'",
    description: "Designed the official poster and banner for Auristra '26', a symposium and hackathon, using Adobe Photoshop.",
    role: "Graphic Designer",
    badge: "Design"
  },
];
// Brand New Internships Data
export const internshipsList = [
  {
    organization: "Innoknowvex Edutech Pvt Ltd, Bangalore",
    role: "Full Stack Web Development (MERN) Intern",
    duration: "July 2026 – October 2026 ",
    skills: ["Full Stack Development", "REST APIs", "Team Collaboration", "Agile Practices"],
    tech: ["MongoDB", "Express.js", "React", "Node.js"],
  },
  {
  organization: "JBM Auto Limited, Oragadam, Chennai",
  role: "Implant Training",
  duration: "10 Days-june 2025",
  skills: ["Team Management","Design Thinking"],
  tech: ["Industrial Automation"],
  },
];
// Brand New Soft Skills Data
export const softSkillsList = [
  { name: "Leadership", icon: "👑", desc: "Guiding teams, managing tasks, and driving project completion with shared vision." },
  { name: "Public Speaking", icon: "🎤", desc: "Confident stage presence, anchoring summits, and delivering articulate technical ideas." },
  { name: "Team Collaboration", icon: "🤝", desc: "Collaborating across fields, building racing carts, and engineering code in sync." },
  { name: "Communication", icon: "💬", desc: "Clear, concise, and structured interactions in both business and technical contexts." },
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex engineering tasks into clean, logical, and modular pieces." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks like FastAPI, Spring Boot, or automation tools like n8n." },
  { name: "Creativity", icon: "🎨", desc: "Blending cinematic aesthetics with software structure to build premium experiences." },
  { name: "Time Management", icon: "⏰", desc: "Balancing B.Tech studies, event hosting, and developing robust software platforms." }
];

export const projects = [
  {
    id: "smart-campus",
    number: "01",
    badge: "🚀 Flagship Project",
    title: "Smart Campus — Faculty Locator & Digital No-Dues System",
    description:
      "A full-stack campus management system for locating faculty and managing digital no-dues clearance. Features JWT authentication, QR-code-based check-in, PIN-based approvals, tamper-proof no-dues certificate generation, and separate dashboards for admin, faculty, and student roles.",
    techTags: ["Node.js", "Express", "React", "MySQL", "Firebase", "JWT"],
    links: {
      github: "https://github.com/jagadeeshktm7/smart-campus", // TODO: add your repo link
      demo: "https://smartcampustu.netlify.app",
    },
    isFlagship: true,
  },
  {
    id: "gridsentinel-ai",
    number: "02",
    badge: "🏆 Hackathon Project",
    title: "GridSentinel AI",
    description:
      "An autonomous, disaster-resilient microgrid command center built for Hybrid Hack 2026 at AARUUSH, SRMIST. Includes ARIA, an AI agent for monitoring and decision support during grid disruptions.",
    techTags: ["React", "Node.js", "AI/ML"],
    links: {
      github: "https://github.com/jagadeeshktm7/GridSentinel-MultiTool-Simulation", // TODO: add link
      demo: null,
    },
    isFlagship: false,
  },
    {
    id: "labxry",
    number: "03",
    badge: "In Progress",
    title: "Labxry: MLT AI MCQ App",
    description:
      "An MCQ app for medical lab students. It uses the Gemini API and a RAG pipeline over a medical microbiology textbook.",
    techTags: ["Gemini API", "RAG", "MongoDB Atlas"],
    links: { github: null },
    isFlagship: false,
  },
  {
    id: "room-booking",
    number: "04",
    badge: "Team Project",
    title: "Room & Resource Booking System",
    description:
      "A course project by a 4-member team for booking rooms and halls, with booking conflict detection.",
    techTags: ["React", "Node.js", "Express", "MongoDB"],
    links: { github: "https://github.com/jagadeeshktm7/CoWork-System" },
    isFlagship: false,
  },
  {
    id: "philanthro-heaven",
    number: "05",
    badge: "Final Year Project",
    title: "Philanthro Heaven",
    description:
      "An AI-assisted platform that connects charities with people in need. Currently being built.",
    techTags: ["Django", "MySQL", "React"],
    links: { github: null },
    isFlagship: false,
  },
  {
    id: "photo-frame-shop",
    number: "06",
    badge: null,
    title: "Photo Frame Shop Website",
    description:
      "A front-end e-commerce style website for browsing and showcasing photo frame products, built with core web technologies.",
    techTags: ["HTML", "CSS", "JavaScript"],
    links: {
      github: "https://github.com/jagadeeshktm7/sagaframes.com", // TODO: add your repo link
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "Workshop On Drone Technology ",
      issuer: "IGNITE SKYLABS [Smvec]",
      icon: "🛩️",
    },
    {
      name: "National Workshop On LLM",
      issuer: "SRMIST",
      icon: "📌",
    },
    {
      name: "Python Full Stack",
      issuer: "Eduskills Academy",
      icon: "⚙️",
    },
    {
      name: "National Level 24hrs Hackthon",
      issuer: "SMVEC",
      icon: "💼",
    },
    {
      name: "Entepreneurship 101",
      issuer: "SRM E-Cell",
      icon: "🎓",
    },
    {
      name: "Hybrid Hack 2026",
      issuer: "SRMIST",
      icon: "📊",
    },
  ],
  viewAllUrl:
    "https://drive.google.com/drive/folders/1E_N-JEEYzuiSmkrjGjzPo4Xl2zf4HDRz",
};

export const education = {
  degree: "B.Tech – Computer Science & Engineering",
  institution: "IES College of Technology (RGPV)",
  cgpa: "8.35",
  graduation: "2027",
  twelfth: "12th Science – 81%",
  tenth: "10th CBSE – 70%",
};

export const footerContent = {
  taglines: [
    "Software Engineering & Web Dev",
    "React",
    "Full Stack Applications",
  ],
  credential: "B.Tech CSE · CGPA 8.25",
  copyright: `© ${new Date().getFullYear()} Jagadeesh | Built with React`,
};

// EmailJS Configuration
// Will read directly from environment variables in Vite (starting with VITE_)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
