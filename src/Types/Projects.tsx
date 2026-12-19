type ProjectType = {
  title: string;
  year: number;
  yearEnd?: number; // if not present it defaults to "Present"
  detailLink?: string;
  abstract: string;
  image: string;
  tags: string[];
  github?: string;
  website?: string;
  paper?: string;
};

export type { ProjectType };
