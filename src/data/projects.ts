import type { ImageMetadata } from "astro";
import deployboard from "@/assets/projects/deployboard.webp";
import grind400 from "@/assets/projects/grind-400.webp";
import nQueens from "@/assets/projects/parallel-n-queens.webp";
import transitops from "@/assets/projects/transitops.webp";

interface Project {
  name: string;
  description: string;
  highlights: string[];
  stack: string[];
  repository: string;
  demo: { url: string; label: string };
  screenshot: { image: ImageMetadata; alt: string };
}

export const projects: Project[] = [
  {
    name: "DeployBoard",
    description:
      "A Kubernetes dashboard for inspecting workloads, streaming pod logs, and managing deployments.",
    highlights: [
      "FastAPI exposes Kubernetes resources over REST and streams pod logs over WebSockets.",
      "The hosted demo simulates cluster state. Local mode connects to a real Kind cluster.",
    ],
    stack: ["Next.js", "FastAPI", "Kubernetes", "WebSockets"],
    repository: "https://github.com/sachhu04/DeployBoard",
    demo: {
      url: "https://deployboard.vercel.app/",
      label: "Live site (GitHub sign-in)",
    },
    screenshot: {
      image: deployboard,
      alt: "DeployBoard’s public page with a preview of the Kubernetes pods dashboard.",
    },
  },
  {
    name: "TransitOps",
    description:
      "A fleet and dispatch platform for coordinating vehicles, drivers, and trips.",
    highlights: [
      "Prisma transactions update the trip, vehicle, and driver together during dispatch.",
      "Role checks in the API restrict dispatch and trip status changes to authorized users.",
    ],
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    repository: "https://github.com/sachhu04/TransitOps",
    demo: {
      url: "https://trytransitops.vercel.app/",
      label: "Live site (sign-in)",
    },
    screenshot: {
      image: transitops,
      alt: "TransitOps overview with fleet status, dispatch controls, and a revenue chart.",
    },
  },
  {
    name: "Parallel N-Queens Visualizer",
    description:
      "An interactive demonstration of how an OpenMP-style solver divides a backtracking search.",
    highlights: [
      "Partitions the search by the first queen’s column.",
      "Animates four simulated threads with board states and logs for placements, backtracking, and solutions.",
    ],
    stack: ["JavaScript", "HTML", "Tailwind CSS"],
    repository: "https://github.com/sachhu04/parallel-n-queen",
    demo: { url: "https://parallel-n-queens.vercel.app/", label: "Live demo" },
    screenshot: {
      image: nQueens,
      alt: "Four simulated N-Queens threads showing chessboards and backtracking logs.",
    },
  },
  {
    name: "GRIND 400",
    description:
      "An interview practice workspace with a searchable problem set, a revision queue, and progress tracking.",
    highlights: [
      "Stores attempts, notes, and spaced-repetition reviews in the browser.",
      "A versioned service worker caches the workspace for offline use.",
    ],
    stack: ["React", "TypeScript", "Vite", "Service Worker"],
    repository: "https://github.com/sachhu04/GRIND-400",
    demo: {
      url: "https://sachhu04.github.io/GRIND-400/#/",
      label: "Live demo",
    },
    screenshot: {
      image: grind400,
      alt: "GRIND 400 practice overview with progress, a daily goal, and an activity calendar.",
    },
  },
];
