import { profile } from "../data/profile";

const profiles = [
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
];

export default function HeroActions() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-3 text-sm font-medium">
      <a
        href="#projects"
        className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-foreground px-4 text-canvas transition-colors hover:bg-muted"
      >
        View projects
        <svg
          aria-hidden="true"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="1.5"
          viewBox="0 0 24 24"
        >
          <path d="M12 5v14m-6-6 6 6 6-6" />
        </svg>
      </a>
      <div className="flex items-center gap-4">
        <a
          href="#resume"
          className="inline-flex min-h-11 items-center rounded-sm py-2 text-muted transition-colors hover:text-foreground"
        >
          Resume
        </a>
        {profiles.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            className="inline-flex min-h-11 items-center gap-1.5 rounded-sm py-2 text-muted transition-colors hover:text-foreground"
          >
            {label}
            <svg
              aria-hidden="true"
              className="size-3.5"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </a>
        ))}
      </div>
    </div>
  );
}
