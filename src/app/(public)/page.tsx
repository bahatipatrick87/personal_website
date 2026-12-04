import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SOCIAL } from "@/lib/social";
import { EDUCATION, EXPERIENCE, LANGUAGES, PROFILE, PROJECTS, TOP_SKILLS } from "@/lib/profile";
import { LanguagesCard } from "@/components/languages-card";
import { ContactList } from "@/components/social-contact-list";
import { SectionCard, TimelineRow } from "@/components/section-card";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: {
    absolute: "Patrick Bahati | Data Scientist, AI Automation & SAP ABAP",
  },
  description:
    "Patrick Bahati is a Data Scientist in Messina, Italy, working in machine learning, federated learning, big data engineering, AI business automation, SAP ABAP Cloud development, and computational neuroscience.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div className="page-stack">
      <HeroSection />
      <StatsBanner />
      <div className="layout-home">
        <div className="col-stack">
          <FeaturedProjects />
          <QuickExperience />
          <QuickEducation />
        </div>
        <div className="col-stack">
          <QuickInfo />
          <TopSkills />
          <LanguagesCard />
          <QuickContact />
        </div>
      </div>
    </div>
  );
}

/* ─── Hero ─────────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="home-hero animate-fade-up">
      <div className="glow-orb" style={{ width: 420, height: 420, top: -100, right: -100, background: "var(--glow-orb-strong)" }} />
      <div className="glow-orb" style={{ width: 300, height: 300, bottom: -60, left: -40, background: "var(--glow-orb-soft)" }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <div className="animate-fade-up delay-100" style={{ marginBottom: "28px" }}>
          <span className="status-badge">
            <span className="status-dot" />
            Open to collaborations &amp; remote roles
          </span>
        </div>

        <div className="hero-identity animate-fade-up delay-200">
          <div className="hero-avatar">
            <Image
              src={PROFILE.photo}
              alt={`Portrait of ${PROFILE.name}`}
              width={110}
              height={110}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
              priority
            />
          </div>
          <div style={{ flex: 1, minWidth: "220px" }}>
            <p className="eyebrow" style={{ marginBottom: "8px" }}>
              Portfolio &amp; Academic Profile
            </p>
            <h1 className="hero-title">{PROFILE.name}</h1>
            <p className="hero-headline">{PROFILE.headline}</p>
          </div>
        </div>

        <div className="hero-bio animate-fade-up delay-300">
          <p>
            I&apos;m a <strong>Data Scientist</strong> completing a{" "}
            <strong>Master&apos;s Degree in Data Science</strong> at the Università degli Studi di Messina. I
            recently completed a research internship in <strong>computational neuroscience</strong> at the Brian
            Lab, building spiking neural networks with Brian2.
          </p>
          <p>
            My work spans <strong>machine learning, deep learning, federated learning, and big data
            engineering</strong>, with projects in real-time data processing, computer vision, and AI-powered
            automation. I have also completed practical training in <strong>AI &amp; business automation</strong>{" "}
            (n8n, OpenAI, RAG) and <strong>SAP ABAP Cloud development</strong> (SAP BTP, CDS, RAP, OData V4,
            Clean Core).
          </p>
          <p>
            Earlier roles in Uganda with <strong>AVSI Foundation</strong>, <strong>Save the Children</strong>,
            and <strong>Windle International Uganda</strong> taught me to communicate clearly with technical and
            non-technical stakeholders alike.
          </p>
        </div>

        <div className="hero-actions animate-fade-up delay-400">
          <Link href="/contact" className="btn btn-primary">
            <MailIcon size={16} /> Contact me
          </Link>
          <a href={PROFILE.cvPath} download="Patrick-Bahati-CV.pdf" className="btn btn-secondary">
            <DownloadIcon size={16} /> Download CV
          </a>
          <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <LinkedInIcon size={15} /> LinkedIn
          </a>
          <a href={SOCIAL.github} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
            <GitHubIcon size={15} /> GitHub
          </a>
        </div>

        <ul className="hero-chips animate-fade-up delay-500">
          {[
            { label: "Location", value: PROFILE.location },
            { label: "Focus", value: "Machine Learning, Big Data & AI Automation" },
            { label: "Degree", value: "MSc Data Science (2024 – Present)" },
          ].map((chip) => (
            <li key={chip.label} className="chip">
              <span style={{ fontWeight: 600, color: "var(--accent)" }}>{chip.label}</span>
              <span style={{ color: "var(--text-secondary)" }}>{chip.value}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ─── Stats Banner ─────────────────────────────────────────────────── */
function StatsBanner() {
  const stats = [
    { value: String(EXPERIENCE.length), label: "Professional roles" },
    { value: String(PROJECTS.length), label: "Projects" },
    { value: "4", label: "Certifications" },
    { value: String(LANGUAGES.length), label: "Languages" },
    { value: "4.45 / 5", label: "BSc CGPA" },
  ];

  return (
    <ul className="stats-grid animate-fade-up delay-300">
      {stats.map((s) => (
        <li key={s.label} className="card stat-card">
          <div className="stat-value gradient-text">{s.value}</div>
          <div className="stat-label">{s.label}</div>
        </li>
      ))}
    </ul>
  );
}

/* ─── Featured Projects ─────────────────────────────────────────────── */
function FeaturedProjects() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <SectionCard title="Featured Projects" eyebrow="Data & software work" seeMoreHref="/projects" seeMoreLabel="All projects">
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {featured.map((p) => (
          <article key={p.name} className="mini-card hover-project-card">
            <span className="tag">{p.tag}</span>
            <h3 style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--text-main)", margin: "0 0 4px" }}>{p.name}</h3>
            <p className="tech-line">{p.tech.join(" · ")}</p>
            <p style={{ fontSize: "0.83rem", color: "var(--text-secondary)", lineHeight: 1.6, margin: 0 }}>{p.summary}</p>
          </article>
        ))}
      </div>
    </SectionCard>
  );
}

/* ─── Quick Experience ──────────────────────────────────────────────── */
function QuickExperience() {
  return (
    <SectionCard title="Professional Experience" eyebrow="Career highlights" seeMoreHref="/experience" seeMoreLabel="Full timeline">
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {EXPERIENCE.slice(0, 4).map((r) => (
          <TimelineRow key={r.role + r.period} title={r.role} period={r.period} subtitle={r.org} />
        ))}
      </div>
    </SectionCard>
  );
}

/* ─── Quick Education ───────────────────────────────────────────────── */
function QuickEducation() {
  return (
    <SectionCard title="Education" eyebrow="Academic background" seeMoreHref="/about" seeMoreLabel="Details">
      <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        {EDUCATION.map((e) => (
          <TimelineRow
            key={e.degree}
            title={e.degree}
            period={e.period}
            subtitle={`${e.school}, ${e.location}`}
            dotColor="var(--accent-2)"
          />
        ))}
      </div>
    </SectionCard>
  );
}

/* ─── Quick Info ────────────────────────────────────────────────────── */
function QuickInfo() {
  const rows = [
    { label: "Location", value: "Messina, Sicily, Italy" },
    { label: "Nationality", value: PROFILE.nationality },
    { label: "Studies", value: "MSc Data Science" },
    { label: "University", value: "Università degli Studi di Messina" },
    { label: "Previous", value: "BSc BIT, CGPA 4.45 / 5.00" },
    { label: "Availability", value: "Open to opportunities" },
  ];

  return (
    <SectionCard title="At a Glance" eyebrow="Snapshot">
      <dl style={{ display: "flex", flexDirection: "column", gap: "4px", margin: 0 }}>
        {rows.map((r) => (
          <div key={r.label} className="info-row">
            <dt>{r.label}</dt>
            <dd>{r.value}</dd>
          </div>
        ))}
      </dl>
    </SectionCard>
  );
}

/* ─── Top Skills ────────────────────────────────────────────────────── */
function TopSkills() {
  return (
    <SectionCard title="Technical Skills" eyebrow="Stack" seeMoreHref="/about#skills" seeMoreLabel="All skills">
      <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
        {TOP_SKILLS.map((g) => (
          <div key={g.label}>
            <p className="skill-group-label">{g.label}</p>
            <div className="tag-row">
              {g.items.map((item) => (
                <span key={item} className="skill-tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionCard>
  );
}

/* ─── Quick Contact ─────────────────────────────────────────────────── */
function QuickContact() {
  return (
    <SectionCard title="Get in Touch" eyebrow="Contact">
      <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "16px", lineHeight: 1.65 }}>
        Open to data science, AI research, computational neuroscience, and data engineering opportunities
        worldwide.
      </p>
      <ContactList />
    </SectionCard>
  );
}
