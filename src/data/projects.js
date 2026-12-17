import { GraduationCap, ShoppingBag } from "lucide-react";

export const featuredProjects = [
  {
    id: "learning-management-system",
    name: "Multi-Tenant Learning Management System",
    category: "Full Stack MERN Project",
    status: "Completed",
    description:
      "A full-stack, multi-tenant learning management system designed to manage educational institutions through four role-based dashboards, secure authentication, and centralized academic operations.",
    previewIcon: GraduationCap,
    image: {
      src: "/images/projects/lms-project.png",
      alt: "LMS student dashboard showing assignments, scheduled exams, published results, and pending fees",
    },
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Redux Toolkit",
      "Tailwind CSS",
      "JWT",
    ],
    progress: {
      implemented: [
        "Multi-tenant architecture",
        "Four role-based dashboards",
        "JWT authentication and role-based authorization",
        "Institute management",
        "Student and teacher management",
        "Course and batch management",
        "Attendance management",
        "Assignments and submissions",
        "Examinations and results",
        "Fee and payment management",
        "REST API integration",
        "Responsive user interface",
      ],
      planned: [],
    },
    links: {
      demo: { url: "https://multi-tenant-lmss.netlify.app/login", availability: null },
      source: { url: "https://github.com/vikasweb3/multi-tenant-lms", availability: null },
    },
  },
  {
    id: "ghar-accessories",
    name: "GHAR Accessories",
    category: "Full Stack E-commerce Platform",
    status: "In Development",
    description:
      "An e-commerce platform in development for home and kitchen products. The backend foundation includes MongoDB connectivity, request validation, and centralized error handling.",
    previewIcon: ShoppingBag,
    image: null,
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "Mongoose",
      "Zod",
      "Vitest",
    ],
    progress: {
      implemented: [
        "Modular Express backend foundation",
        "Database schema and REST API design documentation",
        "MongoDB connection management",
        "Environment and request validation",
        "Centralized error handling",
        "Automated backend tests",
      ],
      planned: [
        "Storefront and admin dashboard",
        "Catalog browsing, checkout, and order tracking",
      ],
    },
    links: {
      demo: { url: null, availability: "No live demo" },
      source: { url: null, availability: "No public repository" },
    },
  },
];
