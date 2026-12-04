import { SOCIAL, SOCIAL_LINK_LIST, type SocialKey } from "@/lib/social";
import { PROFILE } from "@/lib/profile";
import { GitHubIcon, LinkedInIcon, MailIcon, PhoneIcon } from "@/components/icons";

const SOCIAL_ICONS: Record<SocialKey, typeof GitHubIcon> = {
  linkedin: LinkedInIcon,
  github: GitHubIcon,
};

function ContactItem({
  href,
  label,
  value,
  Icon,
  external,
}: {
  href: string;
  label: string;
  value: string;
  Icon: typeof GitHubIcon;
  external?: boolean;
}) {
  return (
    <a
      href={href}
      className="contact-item"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <Icon size={17} />
        <span style={{ fontWeight: 600 }}>{label}</span>
      </span>
      <span className="contact-item-value">{value}</span>
    </a>
  );
}

/** Email, phone and social profiles as a vertical list of links. */
export function ContactList() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
      <ContactItem href={`mailto:${PROFILE.email}`} label="Email" value={PROFILE.email} Icon={MailIcon} />
      <ContactItem href={PROFILE.phone.href} label="Phone" value={PROFILE.phone.display} Icon={PhoneIcon} />
      {SOCIAL_LINK_LIST.map((s) => (
        <ContactItem
          key={s.key}
          href={SOCIAL[s.key]}
          label={s.label}
          value={s.handle}
          Icon={SOCIAL_ICONS[s.key]}
          external
        />
      ))}
    </div>
  );
}
