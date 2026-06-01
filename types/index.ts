export interface HeroSection {
  id: string;
  name: string;
  title: string;
  tagline: string;
  description: string;
  avatarUrl?: string | null;
  portraitUrl?: string | null;
  resumeUrl?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  twitterUrl?: string | null;
  aboutDayJob?: string | null;
  aboutOutOfOffice?: string | null;
  aboutTitle?: string | null;
  aboutBio?: string | null;
  superpower1Title?: string | null;
  superpower1Desc?: string | null;
  superpower2Title?: string | null;
  superpower2Desc?: string | null;
  superpower3Title?: string | null;
  superpower3Desc?: string | null;
  superpower4Title?: string | null;
  superpower4Desc?: string | null;
  exp1Years?: string | null;
  exp1Company?: string | null;
  exp1Role?: string | null;
  exp1Desc?: string | null;
  exp2Years?: string | null;
  exp2Company?: string | null;
  exp2Role?: string | null;
  exp2Desc?: string | null;
  exp3Years?: string | null;
  exp3Company?: string | null;
  exp3Role?: string | null;
  exp3Desc?: string | null;
  exp4Years?: string | null;
  exp4Company?: string | null;
  exp4Role?: string | null;
  exp4Desc?: string | null;
  edu1Years?: string | null;
  edu1School?: string | null;
  edu1Degree?: string | null;
  edu1Desc?: string | null;
  edu2Years?: string | null;
  edu2School?: string | null;
  edu2Degree?: string | null;
  edu2Desc?: string | null;
  edu3Years?: string | null;
  edu3School?: string | null;
  edu3Degree?: string | null;
  edu3Desc?: string | null;
  edu4Years?: string | null;
  edu4School?: string | null;
  edu4Degree?: string | null;
  edu4Desc?: string | null;
  updatedAt: string;
}

export interface Project {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  coverImage?: string | null;
  gifUrl?: string | null;
  videoUrl?: string | null;
  tags: string[];
  liveUrl?: string | null;
  githubUrl?: string | null;
  featured: boolean;
  order: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  tags: string[];
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  id: string;
  name: string;
  icon?: string | null;
  category: string;
  level: number;
  order: number;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export type ApiResponse<T> = {
  data: T;
  error?: string;
};
