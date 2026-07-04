export type Course = {
  title: string;
  duration: string;
  level: string;
  topics: string[];
  projects: string;
  certificate: boolean;
};

export type Project = {
  title: string;
  overview: string;
  problem: string;
  solution: string;
  technologies: string[];
  impact: string[];
};
