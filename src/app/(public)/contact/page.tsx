import type { Metadata } from "next";
import { PageHero, SectionCard } from "@/components/section-card";
import { ContactList } from "@/components/social-contact-list";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Patrick Bahati about data science, machine learning, and AI automation roles or collaborations.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="page-stack">
      <PageHero
        eyebrow="Get in touch"
        title="Contact"
        subtitle="I am open to new roles, freelance work, and research collaborations."
      />

      <div className="layout-contact animate-fade-up delay-100">
        <SectionCard title="Contact Details" eyebrow="Reach out">
          <ContactList />
        </SectionCard>

        {/* Posts to /api/contact, which stores the message and emails it */}
        <SectionCard title="Send a Message" eyebrow="Direct line">
          <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", marginBottom: "16px", lineHeight: 1.6 }}>
            Your message goes straight to my inbox. I usually reply within two working days.
          </p>
          <ContactForm />
        </SectionCard>
      </div>
    </div>
  );
}
