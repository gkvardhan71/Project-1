import { BarChart3, Brain, Database, Gauge, LineChart, Sparkles, Table2, Workflow } from "lucide-react";

export const owner = {
  name: "Keshavardhan",
  title: "Looker • BigQuery • Power BI Trainer",
  description: "Helping professionals master Business Intelligence through real-world projects, practical training, and enterprise experience.",
  mission: "Helping professionals become industry-ready Data Analytics Engineers through real-time projects and practical training.",
  stats: [
    { label: "Years Experience", value: "8+" },
    { label: "Students Trained", value: "2.5K+" },
    { label: "Projects Delivered", value: "75+" },
    { label: "Dashboards Built", value: "180+" }
  ],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "GitLab", href: "https://gitlab.com/" },
    { label: "GitHub", href: "https://github.com/" },
    { label: "Email", href: "mailto:hello@keshavardhan.com" },
    { label: "WhatsApp", href: "https://wa.me/" }
  ]
};

export const navItems = [
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Courses", href: "/courses" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" }
];

export const timeline = ["Power BI Developer", "Looker Developer", "BigQuery Specialist", "Corporate Trainer", "Generative AI Enthusiast"];

export const skills = [
  { name: "LookML", level: "Expert", icon: Workflow, description: "Semantic modeling, explores, access filters, PDTs, and reusable analytics layers." },
  { name: "BigQuery", level: "Expert", icon: Database, description: "Warehouse design, partitioning, clustering, cost control, and performance tuning." },
  { name: "Power BI", level: "Advanced", icon: BarChart3, description: "DAX, modeling, governance, report design, and enterprise dashboard delivery." },
  { name: "SQL", level: "Expert", icon: Table2, description: "Analytics SQL, window functions, dimensional modeling, and interview-ready problem solving." },
  { name: "Python", level: "Advanced", icon: Sparkles, description: "Automation, data prep, notebooks, and lightweight analytics workflows." },
  { name: "Generative AI", level: "Advanced", icon: Brain, description: "AI-assisted BI, prompt workflows, embedded insights, and analytics productivity systems." },
  { name: "Dashboard Design", level: "Expert", icon: LineChart, description: "Executive-ready layouts, KPI systems, visual hierarchy, and decision-focused UX." },
  { name: "Performance Optimization", level: "Expert", icon: Gauge, description: "Query tuning, dashboard speed, model efficiency, and scalable delivery patterns." }
];
