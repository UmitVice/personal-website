export interface Role {
  company: string;
  title: string;
  /** ISO year-month (YYYY-MM), used for <time dateTime> and display labels. */
  start: string;
  end: string;
  location: string;
  summary: string;
  /** Id of the matching company project card. */
  projectId: string;
}

export interface Profile {
  hero: {
    availability: string;
    statement: readonly [string, string];
    intro: string;
    now: { label: string; text: string; href: string };
    location: string;
    previously: readonly string[];
    notes: readonly { title: string; body: string }[];
  };
  proofPoints: readonly { value: string; label: string; detail: string }[];
  principles: readonly { title: string; body: string }[];
  skillGroups: readonly { label: string; skills: readonly string[] }[];
  roles: readonly Role[];
  earlierRoles: readonly { company: string; title: string; period: string }[];
  education: { school: string; degree: string; period: string };
  languages: readonly { name: string; level: string }[];
}
