import { profile } from "./profile";

interface EducationEntry {
  institution: string;
  qualification: string;
  start: string;
  end: string;
  expected?: boolean;
  result: string;
}

export const education: EducationEntry[] = [
  {
    institution: profile.institution,
    qualification: "B.Tech in Computer Science and Engineering",
    start: "2023-08",
    end: "2027-04",
    expected: true,
    result: "CGPA 8.96/10",
  },
  {
    institution: "St. Anne’s Convent School, Chandigarh",
    qualification: "High School Diploma",
    start: "2020-05",
    end: "2022-06",
    result: "93.4%",
  },
];
