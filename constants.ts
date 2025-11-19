import { ProfileData, SectionId } from './types';

export const NAV_ITEMS = [
  { id: SectionId.DASHBOARD, label: 'Control Tower', icon: 'LayoutDashboard' },
  { id: SectionId.EXPERIENCE, label: 'Logistics History', icon: 'Truck' },
  { id: SectionId.SKILLS, label: 'Inventory / Skills', icon: 'PackageCheck' },
  { id: SectionId.EDUCATION, label: 'Cert. Origins', icon: 'GraduationCap' },
];

export const PROFILE_DATA: ProfileData = {
  name: "Amoghavarsha Nripatunga",
  headline: "Digital Transformation | Smart Supply Chain | Global Supply Chain Application Engineer",
  location: "Bengaluru, Karnataka, India",
  connections: 326,
  about: [
    "Passionate about accelerating India's growth momentum through energy transition, digitization, and sustainability.",
    "Driving impact through innovation, IoT, Data, AI, and Supply Chain optimization.",
    "Currently managing Run and Operations of Global Trade applications at Schneider Electric."
  ],
  experiences: [
    {
      id: "EXP-001",
      role: "Global Supply Chain Application Engineer",
      company: "Schneider Electric",
      duration: "Sep 2024 - Present",
      location: "Bengaluru, Karnataka, India",
      type: "Full-time",
      description: "Responsible for Run and Operations of Global Trade applications. Focusing on Business Analysis and Customs Regulations.",
      skills: ["Global Trade", "App Support", "Smart Supply Chain"]
    },
    {
      id: "EXP-002",
      role: "Graduate Engineer Trainee",
      company: "Schneider Electric",
      duration: "Sep 2023 - Sep 2024",
      location: "Bengaluru, Karnataka, India",
      type: "Full-time",
      description: "Run and Support of Global Trade Application. Gained expertise in troubleshooting and interoperability of supply chain systems.",
      skills: ["Interpersonal Skills", "Supply Chain Logic"]
    },
    {
      id: "EXP-003",
      role: "Intern",
      company: "Schneider Electric",
      duration: "Feb 2023 - Sep 2023",
      location: "Bengaluru",
      type: "Internship",
      description: "Troubleshooting complex system issues and developing interpersonal communication skills within a global team.",
      skills: ["Troubleshooting", "Logistics"]
    },
    {
      id: "EXP-004",
      role: "Intern",
      company: "Hype Luxury",
      duration: "Jul 2022 - Oct 2022",
      location: "Bengaluru, Karnataka, India",
      type: "Internship",
      description: "Engineering internship focusing on operational workflows.",
      skills: ["Engineering", "Luxury Auto"]
    }
  ],
  education: [
    {
      id: "EDU-001",
      institution: "JSS SCIENCE AND TECHNOLOGY UNIVERSITY",
      degree: "Bachelor of Engineering - BE, Industrial and Production Engineering",
      year: "2019 - 2023",
      logoPlaceholder: "JSS"
    },
    {
      id: "EDU-002",
      institution: "SRKVS Mysuru",
      degree: "Highschool and Pre University, Science",
      year: "2014 - 2019",
      logoPlaceholder: "SRK"
    }
  ],
  skills: [
    { name: "Data Analysis", level: 90, category: "Technical" },
    { name: "Customs Regulations", level: 85, category: "Domain" },
    { name: "Smart Supply Chain", level: 95, category: "Domain" },
    { name: "Business Analysis", level: 80, category: "Technical" },
    { name: "Engineering Drawings", level: 75, category: "Technical" },
    { name: "IoT & AI Integration", level: 70, category: "Technical" },
  ]
};