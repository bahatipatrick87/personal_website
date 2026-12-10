import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { SOCIAL } from "@/lib/social";
import { EDUCATION, EXPERIENCE, FOCUS_AREAS, PROFILE, PROJECTS, UPDATES } from "@/lib/profile";
import { SectionHeading, TimelineRow } from "@/components/section-card";
import { ProjectCard } from "@/components/project-card";
import { ArrowRightIcon, DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: {
    absolute: "Patrick Bahati | Data Scientist, Machine Learning & AI",
  },
  description:
    "Patrick Bahati is a Data Scientist in Messina, Italy. He builds machine learning models that turn data into useful predictions, from fraud detection to image recognition and AI assistants.",
  alternates: { canonical: "/" },
};

const HIGHLIGHTS = [
  { value: "82%", label: "accuracy for an image model trained on 8 devices without sharing their data" },
  { value: "<2s", label: "to flag a suspicious card payment, tested on 280,000+ transactions" },
  { value: "10,000+", label: "satellite images processed per second by a parallel pipeline" },
  { value: "~91%", label: "accuracy recognising 38 plant diseases from a leaf photo" },
];

export default function Home() {
  const featured = PROJECTS.filter((p) => p.featured);

  return (
    <div className="page-stack">
      <HeroSection />

      <section aria-labelledby="results-heading" className="animate-fade-up delay-200">
        <h2 id="results-heading" className="sr-only">
          Results at a glance
        </h2>
        <ul className="metric-strip">
          {HIGHLIGHTS.map((h) => (
            <li key={h.value} className="metric-card">
              <span className="metric-value">{h.value}</span>
              <span className="metric-label">{h.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="focus-heading">
        <SectionHeading id="focus-heading" eyebrow="What I do" title="What I work on" />
        <ul className="focus-grid">
          {FOCUS_AREAS.map((a, i) => (
            <li key={a.title} className="focus-card">
              <span className="focus-index">{String(i + 1).padStart(2, "0")}</span>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      <ResearchSection />

      <section aria-labelledby="projects-heading">
        <SectionHeading
          id="projects-heading"
          eyebrow="Selected work"
          title="Featured projects"
          action={{ href: "/projects", label: "All projects" }}
        />
        <div className="projects-grid">
          {featured
            .filter((p) => p.tag !== "Research in progress")
            .map((p) => (
              <ProjectCard key={p.name} project={p} compact />
            ))}
        </div>
      </section>

      <div className="layout-split">
        <section aria-labelledby="exp-heading" className="card">
          <SectionHeading
            id="exp-heading"
            eyebrow="Career"
            title="Experience"
            action={{ href: "/experience", label: "Full timeline" }}
            inCard
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {EXPERIENCE.slice(0, 4).map((r) => (
              <TimelineRow key={r.role + r.period} title={r.role} period={r.period} subtitle={r.org} />
            ))}
          </div>
          <h3 className="subheading">Education</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {EDUCATION.map((e) => (
              <TimelineRow key={e.degree} title={e.degree} period={e.period} subtitle={e.school} />
            ))}
          </div>
        </section>

        <section aria-labelledby="updates-heading" className="card">
          <SectionHeading id="updates-heading" eyebrow="News" title="Recent updates" inCard />
          <ol className="updates-list">
            {UPDATES.map((u) => (
              <li key={u.date + u.text}>
                <span className="update-date">{u.date}</span>
                <p>{u.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <ContactBand />
    </div>
  );
}

/* ─── Hero ─────────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="home-hero animate-fade-up">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="glow-orb" style={{ width: 420, height: 420, top: -120, right: -80, background: "var(--glow-orb-strong)" }} />
      <div className="glow-orb" style={{ width: 320, height: 320, bottom: -80, left: -60, background: "var(--glow-orb-soft)" }} />

      <div className="hero-layout">
        <div className="hero-text">
          <p className="hero-greeting animate-fade-up delay-100">
            Hello <span aria-hidden="true">·</span> Muraho <span aria-hidden="true">·</span> Ciao
          </p>
          <h1 className="hero-title animate-fade-up delay-100">
            I&apos;m {PROFILE.name}, <span className="gradient-text">a Data Scientist</span> who turns data into
            decisions.
          </h1>
          <p className="hero-lead animate-fade-up delay-200">
            I build models that learn from data to spot problems early and make useful predictions, from catching
            card fraud in seconds to recognising plant diseases in a photo. I&apos;m finishing an M.Sc. in Data
            Science at the University of Messina, where my thesis teaches a computer to hear when a machine is
            starting to fail.
          </p>

          <div className="hero-actions animate-fade-up delay-300">
            <a href={PROFILE.cvPath} download="Patrick-Bahati-CV.pdf" className="btn btn-primary">
              <DownloadIcon size={16} /> Download CV
            </a>
            <Link href="/contact" className="btn btn-secondary">
              <MailIcon size={16} /> Get in touch
            </Link>
            <a
              href={SOCIAL.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn icon-btn-lg"
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon size={17} />
            </a>
            <a
              href={SOCIAL.github}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn icon-btn-lg"
              aria-label="GitHub profile"
              title="GitHub"
            >
              <GitHubIcon size={17} />
            </a>
          </div>

          <p className="hero-meta animate-fade-up delay-400">
            <span className="status-badge">
              <span className="status-dot" />
              Open to data science and machine learning roles
            </span>
            <span className="hero-location">{PROFILE.location}</span>
          </p>
        </div>

        <div className="hero-visual animate-fade-up delay-200">
          <div className="hero-photo">
            <Image
              src={PROFILE.photo}
              alt={`Photo of ${PROFILE.name}`}
              fill
              sizes="(max-width: 900px) 260px, 320px"
              style={{ objectFit: "cover", objectPosition: "60% 40%" }}
              priority
            />
          </div>
          <div className="hero-note">
            <span className="hero-note-label">Currently</span>
            <span>M.Sc. thesis on early fault detection in machines</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Research ─────────────────────────────────────────────────────── */
function ResearchSection() {
  const thesis = EDUCATION[0];
  return (
    <section aria-labelledby="research-heading" className="research-card">
      <div>
        <p className="eyebrow research-eyebrow">Current research · M.Sc. thesis</p>
        <h2 id="research-heading" className="research-title">
          Hearing when a machine is about to fail
        </h2>
        <p className="research-text">
          Machines vibrate in a steady pattern when they are healthy. My thesis builds a brain-inspired model, a
          spiking neural network, that learns this normal pattern from vibration sensors and raises an alarm in
          real time as soon as it changes, so a fault can be fixed before the machine breaks down.
        </p>
        <p className="research-meta">
          {thesis.school} · Supervisor: Prof. Dario Bruneo · In progress
        </p>
      </div>
      <ul className="research-steps" aria-label="How it works">
        <li>
          <span>1</span>Listen to vibration sensors
        </li>
        <li>
          <span>2</span>Learn the healthy pattern
        </li>
        <li>
          <span>3</span>Raise an alarm when it changes
        </li>
      </ul>
    </section>
  );
}

/* ─── Contact band ─────────────────────────────────────────────────── */
function ContactBand() {
  return (
    <section className="contact-band" aria-labelledby="contact-band-heading">
      <div>
        <h2 id="contact-band-heading">Have a data problem or an opening in your team?</h2>
        <p>I&apos;d be glad to hear about it. I usually reply within two working days.</p>
      </div>
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <Link href="/contact" className="btn btn-light">
          Contact me <ArrowRightIcon size={16} />
        </Link>
        <a href={`mailto:${PROFILE.email}`} className="btn btn-ghost-light">
          <MailIcon size={16} /> {PROFILE.email}
        </a>
      </div>
    </section>
  );
}
