import { SOCIAL, SOCIAL_LINK_LIST } from "@/lib/social";
import { PROFILE } from "@/lib/profile";

export function SocialFooter() {
  return (
    <nav
      className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[11px]"
      aria-label="Contact and social links"
    >
      <a
        href={`mailto:${PROFILE.email}`}
        className="font-medium text-[color:var(--accent)] underline-offset-2 transition-opacity hover:opacity-80 hover:underline"
      >
        Email
      </a>
      {SOCIAL_LINK_LIST.map((s) => (
        <span key={s.key} className="inline-flex items-center gap-x-3">
          <span className="text-[color:var(--border-medium)]" aria-hidden>
            ·
          </span>
          <a
            href={SOCIAL[s.key]}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[color:var(--accent)] underline-offset-2 transition-opacity hover:opacity-80 hover:underline"
          >
            {s.label}
          </a>
        </span>
      ))}
    </nav>
  );
}
