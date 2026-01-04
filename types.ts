
export interface Project {
  title: string;
  tech: string[];
  problem: string;
  approach: string;
  impact: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  type: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  grade: string;
}

export interface Certification {
  name: string;
  issuer: string;
  date: string;
}
