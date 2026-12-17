import {
  BookOpen,
  CloudUpload,
  CodeXml,
  Database,
  FlaskConical,
  GitBranch,
  Github,
  Layers,
  PanelsTopLeft,
  Server,
  Terminal,
} from "lucide-react";

export const resumeUrl = `${import.meta.env.BASE_URL}documents/vikas-resume.pdf`;

const portraitPath = `${import.meta.env.BASE_URL}images/profile`;

export const portraitWebp = `${portraitPath}.webp`;
export const portraitImage = {
  src: `${portraitPath}.png`,
  alt: "Vikas wearing a dark formal jacket",
  width: 937,
  height: 1369,
  decoding: "async",
};

export const skillCategories = [
  {
    name: "Languages",
    icon: CodeXml,
    technologies: ["HTML5", "CSS3", "JavaScript (ES6+)"],
  },
  {
    name: "Frontend",
    icon: PanelsTopLeft,
    technologies: ["React.js", "Tailwind CSS", "React Router", "Responsive Design"],
  },
  {
    name: "State Management",
    icon: Layers,
    technologies: ["Redux Toolkit"],
  },
  {
    name: "Backend",
    icon: Server,
    technologies: ["Node.js", "Express.js", "REST APIs", "JWT"],
  },
  {
    name: "Database",
    icon: Database,
    technologies: ["MongoDB", "MongoDB Atlas", "Mongoose"],
  },
  {
    name: "Software Engineering",
    icon: BookOpen,
    technologies: ["HLD", "LLD", "API Design", "Database Design", "Error Handling"],
  },
  {
    name: "Validation and Testing",
    icon: FlaskConical,
    technologies: ["Zod", "Vitest"],
  },
  {
    name: "Developer Tools",
    icon: Terminal,
    technologies: ["Git", "GitHub", "VS Code", "npm", "Vite", "ESLint"],
  },
  {
    name: "Deployment",
    icon: CloudUpload,
    technologies: ["Netlify"],
  },
];

export const technologyIcons = {
  Git: GitBranch,
  GitHub: Github,
};
