import { profile } from "../data/profile";

const iconClass = "size-6";

export default function HeroActions() {
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm font-medium">
      <a
        href={profile.links.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub (opens in a new tab)"
        className="grid size-14 place-items-center rounded-xl border border-divider bg-surface text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconClass}
        >
          <path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.69c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.6 9.6 0 0 1 12 7.01a9.6 9.6 0 0 1 2.5.34c1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.58c0 .27.18.58.69.48A10 10 0 0 0 22 12c0-5.52-4.48-10-10-10Z" />
        </svg>
      </a>
      <a
        href={profile.links.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LinkedIn (opens in a new tab)"
        className="grid size-14 place-items-center rounded-xl border border-divider bg-surface text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="currentColor"
          className={iconClass}
        >
          <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2ZM8.5 18h-3V9h3v9ZM7 7.8a1.65 1.65 0 1 1 0-3.3 1.65 1.65 0 0 1 0 3.3ZM18.5 18h-3v-4.4c0-1.1-.02-2.5-1.54-2.5-1.54 0-1.78 1.18-1.78 2.42V18h-3V9h2.88v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.6V18Z" />
        </svg>
      </a>
      <a
        href={"mailto:" + profile.email}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Email (opens in a new tab or app)"
        className="grid size-14 place-items-center rounded-xl border border-divider bg-surface text-muted transition-colors hover:bg-surface-hover hover:text-foreground"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={iconClass}
        >
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      </a>
      <a
        href="#resume"
        className="ml-2 inline-flex min-h-11 items-center rounded-sm px-2 text-muted underline decoration-divider underline-offset-4 hover:text-foreground"
      >
        Resume
      </a>
    </div>
  );
}
