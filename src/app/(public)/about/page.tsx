import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EDUCATION, SKILL_GROUPS } from "@/lib/profile";
import { PageHero, SectionCard } from "@/components/section-card";
import { LanguagesCard } from "@/components/languages-card";
import { ExternalIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Background, education, certifications, and technical skills of Patrick Bahati, Data Scientist with experience in machine learning, AI automation, SAP ABAP Cloud, and computational neuroscience.",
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
      "First course of the Machine Learning Specialization: linear and logistic regression, gradient descent, regularization, and classification.",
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
        Built AI-powered business automation workflows with n8n, OpenAI, Google Gemini, REST APIs, and Google
        Workspace, applying prompt engineering, RAG pipelines, AI agents, and multi-agent workflow design. See the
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
      "Modern SAP development with ABAP Cloud, SAP BTP, CDS Views, RAP, and OData V4. Built sample ABAP applications, semantic CDS Views, and a RAP Business Object exposed through OData V4 service bindings, following Clean Core principles on the SAP BTP ABAP Environment (Steampunk).",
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
        subtitle="Data becomes valuable when it turns into decisions — from spiking neurons to real-world business problems."
      />

      <div className="layout-about animate-fade-up delay-100">
        <div className="col-stack">
          <SectionCard title="Profile" eyebrow="Summary">
            <div className="prose-block">
              <p>
                I am Patrick Bahati, a <strong>Data Scientist and AI Automation Developer</strong> with a background
                in Business Information Technology, currently completing a{" "}
                <strong>Master&apos;s Degree in Data Science</strong> at the Università degli Studi di Messina.
              </p>
              <p>
                My experience covers <strong>machine learning, deep learning, federated learning, big data
                engineering, and software development</strong>. I have built real-time data pipelines, computer
                vision models, and AI-powered automation, and I enjoy explaining complex results simply to technical
                and non-technical audiences. The{" "}
                <Link href="/projects" className="inline-link">
                  Projects page
                </Link>{" "}
                has full write-ups, including a federated learning study comparing FedAvg and FedMedian on non-IID
                CIFAR-10.
              </p>
              <p>
                I have practical training in <strong>AI &amp; Business Automation</strong> (n8n, RAG, AI agents,
                multi-agent workflows) and in <strong>SAP ABAP Cloud</strong> (SAP BTP, CDS Views, RAP, OData V4,
                Clean Core), reflecting my interest in where data, enterprise systems, and business needs meet.
              </p>
              <p>
                Most recently I was a <strong>Computational Neuroscience Research Intern</strong> at the Brian Lab,
                working on spiking neural networks, Leaky Integrate-and-Fire models, STDP, and Reward-Modulated STDP
                with Python and Brian2.
              </p>
              <p>
                Before moving into data science, I worked in Uganda as a business coach with{" "}
                <strong>AVSI Foundation</strong>, a research assistant with <strong>Save the Children</strong>, and
                a data clerk with <strong>Windle International Uganda</strong>, which strengthened my communication,
                teamwork, and problem-solving.
              </p>
              <p>
                I am looking for roles where I can apply these skills to real-world problems in data, AI, automation,
                and enterprise technology.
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
