import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EDUCATION, PROFESSIONAL_SKILLS, SKILL_GROUPS, SOFT_SKILLS } from "@/lib/profile";
import { PageHero, SectionCard } from "@/components/section-card";
import { LanguagesCard } from "@/components/languages-card";
import { ExternalIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, certifications and skills of Patrick Bahati, Data Scientist working in machine learning, deep learning, generative AI and spiking neural networks.",
  alternates: { canonical: "/about" },
};

type Certification = {
  title: string;
  issuer: React.ReactNode;
  date: string;
  description: React.ReactNode;
  verifyUrl?: string;
  certificate?: { href: string; thumb: string; alt: string };
};

const CERTIFICATIONS: Certification[] = [
  {
    title: "Supervised Machine Learning: Regression and Classification",
    issuer: (
      <>
        DeepLearning.AI &amp; Stanford Online (Andrew Ng) · Coursera
      </>
    ),
    date: "Oct 2026",
    description:
      "First course of the Machine Learning Specialization: linear and logistic regression, gradient descent, regularisation and classification.",
    verifyUrl: "https://coursera.org/verify/Q2VYSO6M7Q6N",
    certificate: {
      href: "/certificates/supervised-ml-regression-classification.pdf",
      thumb: "/certificates/supervised-ml-regression-classification-thumb.jpg",
      alt: "Supervised Machine Learning: Regression and Classification certificate",
    },
  },
  {
    title: "AI & Business Automation",
    issuer: (
      <>
        ReadyForIT, Fondazione Italiana Accenture ETS &amp; The Human Safety Net · delivered by Academy Rapido
      </>
    ),
    date: "Sep 2026",
    description: (
      <>
        Built AI-powered business workflows with n8n, OpenAI, Google Gemini, REST APIs and Google Workspace,
        using prompt engineering, retrieval-augmented generation and AI agents. See the
        AI Customer Support and Multi-Agent Marketing projects on the{" "}
        <Link href="/projects" className="inline-link">
          Projects page
        </Link>
        .
      </>
    ),
    certificate: {
      href: "/certificates/ai-business-automation.pdf",
      thumb: "/certificates/ai-business-automation-thumb.jpg",
      alt: "AI & Business Automation certificate",
    },
  },
  {
    title: "SAP ABAP Cloud Development",
    issuer: "Training & Practical Projects",
    date: "2026",
    description:
      "Practical training in enterprise data modelling and building cloud-based business applications and data services.",
  },
  {
    title: "Next.js App Router Fundamentals",
    issuer: "Vercel · Certificate of Completion",
    date: "Aug 2025",
    description:
      "Next.js App Router architecture, server components, routing, data fetching, and full-stack deployment on Vercel.",
    certificate: {
      href: "/certificates/nextjs-app-router-fundamentals.pdf",
      thumb: "/certificates/nextjs-app-router-fundamentals-thumb.jpg",
      alt: "Next.js App Router Fundamentals certificate",
    },
  },
];

const PRINCIPLES = [
  { title: "Understand the problem first", desc: "Start from the end user's needs before writing any code." },
  { title: "Data integrity above all", desc: "A well-tuned model is only as reliable as the data behind it." },
  { title: "Make results usable", desc: "Translate model outputs into clear, decision-ready insights." },
  {
    title: "Learn from biology",
    desc: "Draw on neuroscience to build more efficient and explainable learning systems.",
  },
];

export default function AboutPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Background"
        title="About Me"
        subtitle="Data becomes valuable when it helps people make better decisions."
      />

      <div className="layout-about animate-fade-up delay-100">
        <div className="col-stack">
          <SectionCard title="Profile" eyebrow="Summary">
            <div className="prose-block">
              <p>
                I am a <strong>Data Scientist</strong> completing an <strong>M.Sc. in Data Science</strong> at the
                Università degli Studi di Messina, with a bachelor&apos;s degree in Business Information Technology.
              </p>
              <p>
                I build machine learning models in Python and take them from raw data all the way to a working
                result: cleaning the data, training and testing the model, and putting it to use. My projects
                include catching card fraud as payments happen, recognising plant diseases from photos, training a
                shared model without moving anyone&apos;s private data, and AI assistants that answer questions
                from a company&apos;s own documents. Full write-ups are on the{" "}
                <Link href="/projects" className="inline-link">
                  Projects page
                </Link>
                .
              </p>
              <p>
                My thesis, supervised by Prof. Dario Bruneo, uses <strong>spiking neural networks</strong> to detect
                faults in industrial machines from vibration data in real time. It builds on my research internship
                at the Brian Lab, where I built spiking neural network models with Python and Brian2.
              </p>
              <p>
                Before moving into data science, I worked in Uganda as a business coach with{" "}
                <strong>AVSI Foundation</strong>, a research assistant with <strong>Save the Children</strong> and a
                data clerk with <strong>Windle International Uganda</strong>. That work taught me to explain results
                clearly to people without a technical background.
              </p>
              <p>
                I am looking for data science and machine learning roles where I can apply these skills to real
                problems.
              </p>
            </div>
          </SectionCard>

          <SectionCard title="How I Work" eyebrow="Principles">
            <div style={{ display: "grid", gap: "12px" }}>
              {PRINCIPLES.map((item) => (
                <div key={item.title} className="mini-card">
                  <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-main)", marginBottom: "4px" }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", margin: 0 }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </SectionCard>

          <div id="skills" style={{ scrollMarginTop: "90px" }}>
            <SectionCard title="Technical Skills" eyebrow="Toolkit">
              <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", margin: "0 0 18px" }}>
                The tools and methods I use day to day, grouped by area.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                {SKILL_GROUPS.map((group) => (
                  <div key={group.label}>
                    <h3 className="skill-group-label">{group.label}</h3>
                    <div className="tag-row">
                      {group.items.map((i) => (
                        <span key={i} className="skill-tag">
                          {i}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <SectionCard title="Professional & Soft Skills" eyebrow="Ways of working">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {[
                { label: "Professional Skills", items: PROFESSIONAL_SKILLS },
                { label: "Soft Skills", items: SOFT_SKILLS },
              ].map((group) => (
                <div key={group.label}>
                  <h3 className="skill-group-label">{group.label}</h3>
                  <div className="tag-row">
                    {group.items.map((i) => (
                      <span key={i} className="skill-tag">
                        {i}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="col-stack">
          <SectionCard title="Education" eyebrow="Academic background">
            <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
              {EDUCATION.map((e) => (
                <div key={e.degree} style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                  <div className="row-between" style={{ alignItems: "flex-start" }}>
                    <h3 style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--text-main)", margin: 0 }}>
                      {e.degree}
                    </h3>
                    <span className="period-text">{e.period}</span>
                  </div>
                  <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", margin: 0 }}>
                    {e.school}, {e.location}
                    {e.note ? ` · ${e.note}` : ""}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Certifications & Training" eyebrow="Professional development">
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {CERTIFICATIONS.map((c) => (
                <article key={c.title} className="mini-card">
                  <div className="row-between" style={{ alignItems: "flex-start", marginBottom: "6px" }}>
                    <h3 style={{ fontSize: "0.92rem", fontWeight: 700, color: "var(--text-main)", margin: 0 }}>
                      {c.title}
                    </h3>
                    <span className="period-text">{c.date}</span>
                  </div>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", margin: "0 0 8px" }}>{c.issuer}</p>
                  <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", margin: 0 }}>{c.description}</p>
                  {(c.certificate || c.verifyUrl) && (
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", marginTop: "12px" }}>
                      {c.certificate && <CertificateLink {...c.certificate} />}
                      {c.verifyUrl && (
                        <a href={c.verifyUrl} target="_blank" rel="noopener noreferrer" className="cert-link">
                          Verify on Coursera <ExternalIcon size={13} />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </SectionCard>

          <LanguagesCard />
        </div>
      </div>
    </div>
  );
}

function CertificateLink({ href, thumb, alt }: { href: string; thumb: string; alt: string }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className="cert-link">
      <span className="cert-thumb">
        <Image src={thumb} alt={alt} fill style={{ objectFit: "cover" }} sizes="56px" />
      </span>
      View certificate <ExternalIcon size={13} />
    </a>
  );
}
