interface ExperienceEntry {
  organization: string;
  role: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
  tools: string[];
}

export const experience: ExperienceEntry[] = [
  {
    organization: "Hewlett Packard Enterprise",
    role: "CPP Intern (Career Preview Program)",
    location: "Remote",
    start: "2026-02",
    end: "2026-07",
    highlights: [
      "Built a Provisioning Reliability Index (PRI) from 2,000+ provisioning jobs to track reliability trends across distributed systems.",
      "Developed an infrastructure simulator that modeled 2,500 compute nodes and provisioning failures across cloud environments.",
      "Used cascade-aware root cause detection to reduce duplicate incident counts by up to 15× and improve metric accuracy.",
    ],
    tools: ["Python", "SQL", "Pandas", "Matplotlib"],
  },
];
