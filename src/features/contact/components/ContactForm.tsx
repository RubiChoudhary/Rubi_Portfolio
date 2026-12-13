"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { PERSONAL_PROFILE } from "@/data/personal";
import { Card } from "@/components/ui/Card/Card";
import { Button } from "@/components/common/Button/Button";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactForm() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email address, and message.");
      return;
    }

    setError(null);
    const mailtoSubject = encodeURIComponent(
      form.subject.trim() || `Frontend Opportunity Inquiry from ${form.name.trim()}`
    );
    const mailtoBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );

    window.location.href = `mailto:${PERSONAL_PROFILE.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setSubmitted(true);
    setForm(INITIAL_FORM);
  };

  return (
    <Card>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="space-y-1">
          <h3>Send a Direct Message</h3>
          <p className="body-sm text-muted">
            Opens your default email client pre-addressed to{" "}
            {PERSONAL_PROFILE.email}.
          </p>
        </div>

        <div className="contact-form__row">
          <div className="contact-field">
            <label htmlFor="contact-name" className="contact-field__label">
              Your Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              placeholder="Recruiter or Hiring Manager Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="contact-field__input"
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email" className="contact-field__label">
              Email Address
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              placeholder="you@company.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="contact-field__input"
            />
          </div>
        </div>

        <div className="contact-field">
          <label htmlFor="contact-subject" className="contact-field__label">
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="Frontend Developer Role / Project Inquiry"
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            className="contact-field__input"
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-message" className="contact-field__label">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            placeholder="Share details about the role, team, or frontend project..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="contact-field__textarea"
          />
        </div>

        {error ? (
          <div className="contact-form__status" role="alert">
            <AlertCircle size={18} strokeWidth={2} aria-hidden="true" />
            <span>{error}</span>
          </div>
        ) : null}

        {submitted ? (
          <div className="contact-form__status" role="status">
            <CheckCircle2 size={18} strokeWidth={2} aria-hidden="true" />
            <span>
              Your email client has been opened with your message ready to send.
            </span>
          </div>
        ) : null}

        <div>
          <Button type="submit" variant="primary">
            <span>Compose Email</span>
            <Send size={16} strokeWidth={2} aria-hidden="true" />
          </Button>
        </div>
      </form>
    </Card>
  );
}
