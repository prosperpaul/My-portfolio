import type { StaticImageData } from "next/image";

import project1 from "@/assets/project1.png";
import project2 from "@/assets/project2.png";
import project3 from "@/assets/project3.png";

export type NavItem = { label: string; href: `#${string}` };

export type Skill = { name: string; level: string };

export type SkillGroup = { title: string; skills: Skill[] };

export type Project = {
  title: string;
  image: StaticImageData;
  githubUrl: string;
  demoUrl: string;
};

export const profile = {
  name: "Chiamaka",
  role: "Front-end Developer",
  cvUrl: "/assets/cv.pdf",
  email: "amakapaul4cbn@gmail.com",
  linkedinUrl: "http://linkedin.com/in/chiamaka-nkwazema-614230283",
  contactLinkedinUrl: "http://linkedin.com/in/chiamaka-nkwazema/",
  githubUrl: "https://github.com/prosperpaul",
};

export const navItems: NavItem[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  experience: ["2+ years", "Front-End Development"],
  education: "Bachelor's Degree in Technology",
  bio: "Biotechnology involves using biological systems, organisms, or derivatives to develop products or processes for various industries, from medicine and agriculture to environmental management and energy production. It combines biology with technology to innovate and improve the quality of life through scientific advancements.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Front-End Development",
    skills: [
      { name: "HTML", level: "Experienced" },
      { name: "CSS", level: "Experienced" },
      { name: "SASS", level: "Intermediate" },
      { name: "JavaScript", level: "Basic" },
      { name: "TypeScript", level: "Basics" },
      { name: "React", level: "Intermediate" },
      { name: "Material UI", level: "Intermediate" },
    ],
  },
  {
    title: "Back-End Development",
    skills: [
      { name: "PostgreSQL", level: "Basic" },
      { name: "Node.JS", level: "Intermediate" },
      { name: "Express.JS", level: "Intermediate" },
      { name: "Python", level: "Basic" },
      { name: "Git", level: "Intermediate" },
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Project One",
    image: project1,
    githubUrl: "https://github.com/prosperpaul/HNG-TASK-1.git",
    demoUrl: "https://github.com/prosperpaul/tutorial.git",
  },
  {
    title: "Project Two",
    image: project2,
    githubUrl: "https://github.com/prosperpaul/I-am-Jane.git",
    demoUrl: "https://github.com/prosperpaul/tutorial.git",
  },
  {
    title: "Project Three",
    image: project3,
    githubUrl: "https://github.com/prosperpaul/tutorial.git",
    demoUrl: "https://github.com/prosperpaul/website.git",
  },
];
