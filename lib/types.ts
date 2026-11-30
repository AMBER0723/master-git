export type Experience = { company: string; logo: string; role: string; period: string; description: string };
export type Project = { title: string; period: string; description: string; tags: string[]; links: { label: string; href: string }[] };
export type Post = { slug: string; title: string; summary: string; date: string; readTime: string; content: string };

export type Portfolio = {
  profile: { name: string; headline: string; email: string; aboutLead: string; about: string; metaDescription: string };
  links: { github: string; linkedin: string; x: string; leetcode: string; resume: string; calendar: string };
  leetcode: { username: string; solved: string; badges: { label: string; sub: string }[] };
  experience: Experience[];
  skills: { group: string; items: string[] }[];
  projects: Project[];
  education: { school: string; degree: string; year: string; score: string }[];
  posts: Post[];
  contact: { blurb: string };
};
export type Section = keyof Portfolio;
