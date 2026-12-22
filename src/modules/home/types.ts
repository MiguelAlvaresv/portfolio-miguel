export type HomeSectionKey = "about" | "projects" | "articles" | "contact";

export type AboutQualityIcon = "interfaces" | "systems" | "product";

export type AboutQuality = {
  name: string;
  description: string;
  icon: AboutQualityIcon;
};

export type SimulatedProject = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  year: number;
  cover: "trajectory" | "field" | "pulse";
};

export type SimulatedArticle = {
  id: string;
  title: string;
  summary: string;
  category: string;
  publishedAt: string;
  publishedLabel: string;
  readingMinutes: number;
  cover: "frame" | "none";
};

export type HomeContent = {
  simulated: true;
  sections: Record<HomeSectionKey, boolean>;
  blogAvailable: boolean;
  hero: {
    positioning: string;
    name: string;
    headline: string;
    summary: string;
  };
  about: {
    paragraphs: string[];
    photoLabel: string;
    qualities: AboutQuality[];
  };
  projects: SimulatedProject[];
  articles: SimulatedArticle[];
  contact: {
    title: string;
    summary: string;
  };
};
