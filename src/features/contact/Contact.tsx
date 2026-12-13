import { MessageSquare } from "lucide-react";
import { Section } from "@/components/ui/Section/Section";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { ContactInfo } from "@/features/contact/components/ContactInfo";
import { ContactForm } from "@/features/contact/components/ContactForm";
import "./contact.css";

export function Contact() {
  return (
    <Section id="contact" alternate ariaLabelledBy="contact-heading">
      <SectionHeading
        id="contact-heading"
        badge="Get In Touch"
        badgeIcon={<MessageSquare size={15} strokeWidth={2.2} />}
        title="Let's Build Something Great Together."
        subtitle="I am interested in frontend development opportunities where I can contribute to building responsive, maintainable and user-focused web applications."
      />

      <div className="contact-grid">
        <ContactInfo />
        <ContactForm />
      </div>
    </Section>
  );
}
