import { Code2, Globe, Layers, LayoutDashboard, Terminal } from "lucide-react";
import { PortfolioProject } from "../models/PortfolioProject";
import { ProjectCategory } from "../models/ProjectCategory";
import { Skill } from "../models/Skill";
import { SkillGroup } from "../models/SkillGroup";
import { Experience } from "../models/Experience";
import { PortfolioCatalog } from "../services/PortfolioCatalog";
import productLogin from "../../assets/projects/product-order-management/login.webp";
import productManager from "../../assets/projects/product-order-management/manager-panel-blurred.webp";
import productCustomers from "../../assets/projects/product-order-management/customer-list-blurred.webp";
import financeDashboard from "../../assets/projects/finance-app/dashboard-cropped.webp";
import financeForecasting from "../../assets/projects/finance-app/forecasting-cropped.webp";
import financeReports from "../../assets/projects/finance-app/reports-cropped.webp";
import chatbotResponse from "../../assets/projects/unity-chatbot/chat-response.webp";
import astroWelcome from "../../assets/projects/astrorush/welcome.webp";
import astroAbout from "../../assets/projects/astrorush/about.webp";
import productCover from "../../assets/projects/covers/product-order-management.webp";
import financeCover from "../../assets/projects/covers/finance-app.webp";
import chatbotCover from "../../assets/projects/covers/unity-chatbot.webp";
import astroCover from "../../assets/projects/covers/astrorush.webp";
import compilerCover from "../../assets/projects/covers/two-pass-compiler-dark.webp";
import compilerOriginal from "../../assets/projects/two-pass-compiler/original-clean.webp";

export const NAV_ITEMS = [
  { id: "about", translationKey: "nav.about" },
  { id: "skills", translationKey: "nav.skills" },
  { id: "experience", translationKey: "nav.experience" },
  { id: "projects", translationKey: "nav.projects" },
  { id: "contact", translationKey: "nav.contact" },
] as const;

export const PROJECT_CATEGORIES = Object.freeze([
  new ProjectCategory("all", "All", <Layers size={14} />),
  new ProjectCategory("web", "Web", <Globe size={14} />),
  new ProjectCategory("management", "Management", <LayoutDashboard size={14} />),
  new ProjectCategory("systems", "Systems", <Terminal size={14} />),
  new ProjectCategory("ai", "AI / ML", <Code2 size={14} />),
]);

const projects = [
  new PortfolioProject({
    id: 1,
    category: "web",
    title: "Product Order Management",
    description: "A management application for custom-sized customer orders, customer records, and order-history tracking.",
    tags: ["JavaScript", "Web", "Order Management"],
    github: "https://github.com/gksngkmn/ProductOrderManagement",
    image: productCover,
    gallery: [productLogin, productManager, productCustomers],
    color: "#7cffd4",
  }),
  new PortfolioProject({
    id: 2,
    category: "management",
    title: "Finance App",
    description: "A Flutter application for account-based income and expense tracking with historical and forward-looking analysis.",
    tags: ["Flutter", "Dart", "Mobile", "Finance"],
    github: "https://github.com/gksngkmn/FinanceApp",
    image: financeCover,
    gallery: [financeDashboard, financeForecasting, financeReports],
    color: "#b57bff",
  }),
  new PortfolioProject({
    id: 3,
    category: "ai",
    title: "Unity ChatBot",
    description: "A voice-enabled chatbot prototype developed with Unity.",
    tags: ["Unity", "C#", "Ready Player Me", "Lip Sync"],
    github: "https://github.com/gksngkmn/UnityChatBot",
    image: chatbotCover,
    gallery: [chatbotResponse],
    color: "#7cb8ff",
  }),
  new PortfolioProject({
    id: 4,
    category: "ai",
    title: "AstroRush",
    description: "A space game where the player steers a rocket to avoid falling meteors.",
    tags: ["Python"],
    github: "https://github.com/gksngkmn/astrorush",
    image: astroCover,
    gallery: [astroWelcome, astroAbout],
    color: "#ff9f7c",
  }),
  new PortfolioProject({
    id: 5,
    category: "systems",
    title: "Simple Two-Pass Compiler",
    description: "A Python-based two-pass compiler with lexical analysis, symbol-table construction, parsing, and semantic analysis.",
    tags: ["Python", "CustomTkinter", "Compiler", "AST"],
    github: "https://github.com/gksngkmn/TwoPassCompiler",
    image: compilerCover,
    gallery: [compilerOriginal],
    color: "#7cffd4",
  }),
];

export const PORTFOLIO_CATALOG = new PortfolioCatalog(projects);

const skills = Object.freeze([
  new Skill("Python", "proficient"),
  new Skill("PHP", "working-knowledge"),
  new Skill("JavaScript", "proficient"),
  new Skill("SQL / PostgreSQL", "proficient"),
  new Skill("C / C++", "proficient"),
  new Skill("Java", "working-knowledge"),
  new Skill("Node.js", "working-knowledge"),
  new Skill("OpenCV", "working-knowledge"),
  new Skill("ROS 2", "working-knowledge"),
  new Skill("Docker", "working-knowledge"),
  new Skill("Cybersecurity", "exploring"),
]);

export const SKILL_GROUPS = Object.freeze([
  new SkillGroup("proficient", "Proficient", "Technologies I can use independently in complete projects.", skills.filter((skill) => skill.level === "proficient")),
  new SkillGroup("working-knowledge", "Working Knowledge", "Technologies I have used and continue to strengthen.", skills.filter((skill) => skill.level === "working-knowledge")),
  new SkillGroup("exploring", "Exploring", "Areas I am currently learning through hands-on work.", skills.filter((skill) => skill.level === "exploring")),
]);

export const EXPERIENCES = Object.freeze([
  new Experience({
    company: "Samsun Büyükşehir Belediyesi — Bilgi İşlem Dairesi Başkanlığı",
    role: "Software Intern",
    startDate: "Aug 2026",
    endDate: "Aug 2026",
    companyUrl: "https://www.samsun.bel.tr/",
    responsibilities: [
      "Built the Intern Tracking System web application end to end as a full-stack developer.",
      "Developed a mini R&D project: a Raspberry Pi based QR code generator connected to the tracking system.",
    ],
    technologies: ["PHP", "Full-Stack", "Raspberry Pi", "QR Code"],
  }),
  new Experience({
    company: "Kuartis Technology",
    role: "Software Engineering Intern",
    startDate: "Jul 16, 2025",
    endDate: "Aug 26, 2025",
    companyUrl: "https://kuartis.com/",
    responsibilities: [
      "Developed a C++ GUI for ROS 2-based autonomous systems by rewriting an existing Python interface with Qt and adding new features.",
      "Annotated computer-vision datasets with CVAT and prepared training data for machine-learning models.",
    ],
    technologies: ["ROS 2", "C++", "Python", "Qt", "CVAT", "Computer Vision"],
  }),
]);
