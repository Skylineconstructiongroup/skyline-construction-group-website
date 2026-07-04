export type Service = {
  slug: string;
  title: string;
  short: string;         // one-line teaser
  intro: string;         // full premium copy
  image: string;
  benefits: string[];
  process?: string[];
  accent?: 'copper' | 'sky';
};

export type Project = {
  slug: string;
  title: string;
  category: 'Dakrenovatie' | 'Plat dak' | 'Gevelrenovatie' | 'Isolatie' | 'Schoorsteen' | 'Lood & Zink';
  location: string;
  year: string;
  cover: string;
  gallery: string[];
  summary: string;
  scope: string[];
  duration: string;
  result: string;
};
