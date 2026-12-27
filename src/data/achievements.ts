import { profile } from "./profile";

interface Achievement {
  title: string;
  description: string;
  links?: { label: string; href: string }[];
}

export const achievements: Achievement[] = [
  {
    title: "Entrepreneurship and Finance Club",
    description:
      "Led student sessions on fundamental analysis, personal finance, and mutual funds as a club sub-lead at IIIT Kottayam.",
  },
  {
    title: "Algorithm practice",
    description:
      "Solved data structure and algorithm problems on LeetCode and Codeforces and published C++ solutions on GitHub.",
    links: [
      { label: "LeetCode profile", href: profile.links.leetcode },
      {
        label: "C++ solutions on GitHub",
        href: `${profile.links.github}/MY-LEETCODE-SOLUTIONS`,
      },
    ],
  },
];
