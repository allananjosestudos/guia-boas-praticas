
export interface Chapter {
  id: string;
  title: string;
  content: string;
  subSections: SubSection[];
}

export interface SubSection {
  title: string;
  text: string;
  alert?: string;
  tip?: string;
}

export interface GlossaryItem {
  term: string;
  definition: string;
}

export interface Book {
  title: string;
  author: string;
  site: string;
  chapters: Chapter[];
  glossary: GlossaryItem[];
}
