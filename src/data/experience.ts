interface ExperienceEntry {
  organization: string;
  role: string;
  location?: string;
  start: string;
  end?: string;
  note?: string;
  logo?: string;
  highlights: string[];
  tools: string[];
}

export const experience: ExperienceEntry[] = [
  {
    organization: "Hewlett Packard Enterprise",
    role: "Incoming intern",
    start: "2027-02-08",
    note: "Incoming",
    logo: "/svg/hpe.svg",
    highlights: [],
    tools: [],
  },
  {
    organization: "Hewlett Packard Enterprise",
    role: "Career Preview Program · Project intern",
    location: "Remote",
    start: "2026-02",
    end: "2026-07",
    highlights: [
      "Worked with five teammates and HPE mentors on a provisioning reliability project.",
      "Analyzed 2,000+ provisioning jobs to build a Provisioning Reliability Index (PRI) for distributed systems.",
      "Developed an infrastructure simulator modeling 2,500 compute nodes and provisioning failures.",
      "Applied cascade-aware root cause detection to reduce duplicate incident counts by up to 15× and improve metric accuracy.",
    ],
    tools: ["Python", "SQL", "Pandas", "Matplotlib"],
  },
];
