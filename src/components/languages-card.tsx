import { LANGUAGES } from "@/lib/profile";
import { SectionCard } from "@/components/section-card";

export function LanguagesCard() {
  return (
    <SectionCard title="Languages" eyebrow="CEFR levels">
      <ul style={{ display: "flex", flexDirection: "column", gap: "12px", listStyle: "none", margin: 0, padding: 0 }}>
        {LANGUAGES.map((l) => (
          <li key={l.name}>
            <div className="row-between" style={{ marginBottom: "5px" }}>
              <span style={{ fontSize: "0.83rem", fontWeight: 600, color: "var(--text-main)" }}>{l.name}</span>
              <span style={{ fontSize: "0.72rem", color: "var(--text-secondary)" }}>{l.level}</span>
            </div>
            <div className="lang-track" aria-hidden="true">
              <div className="lang-bar" style={{ width: `${l.pct}%` }} />
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
