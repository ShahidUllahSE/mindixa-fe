"use client";

import { CONTACT_EMAIL } from "@/lib/contact";
import {
  type ContactFieldErrors,
  validateContactFields,
} from "@/lib/validateContact";
import { FormEvent, useCallback, useState } from "react";

type StatusKind = "info" | "loading" | "success" | "error";

const INITIAL_STATUS =
  "This opens your email app with the message ready to send.";

export default function ContactForm() {
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [statusKind, setStatusKind] = useState<StatusKind>("info");
  const [statusText, setStatusText] = useState(INITIAL_STATUS);
  const [submitting, setSubmitting] = useState(false);

  const clearFieldError = useCallback((field: keyof ContactFieldErrors) => {
    setFieldErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }, []);

  async function onSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    if (submitting) return;

    const f = ev.currentTarget;
    const raw = {
      name: (f.elements.namedItem("name") as HTMLInputElement).value,
      email: (f.elements.namedItem("email") as HTMLInputElement).value,
      subject: (f.elements.namedItem("subject") as HTMLInputElement).value,
      message: (f.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    const { errors, values } = validateContactFields(raw);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatusKind("error");
      setStatusText("Please fix the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    setSubmitting(true);
    setStatusKind("loading");
    setStatusText("Preparing your message…");

    const subject = values.subject || "Website enquiry";
    const body = `${values.message}\n\n${values.name} (${values.email})`;
    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    await new Promise((resolve) => window.setTimeout(resolve, 320));

    try {
      window.location.href = mailto;
      setStatusKind("success");
      setStatusText(
        "Your email app should open with your message ready to send. If nothing opens, email us directly at " +
          CONTACT_EMAIL +
          "."
      );
    } catch {
      setStatusKind("error");
      setStatusText(
        `We could not open your email app. Please email ${CONTACT_EMAIL} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  }

  const noteClass =
    "note" +
    (statusKind === "error" ? " is-error" : statusKind === "success" ? " is-success" : "");

  return (
    <form id="cf" noValidate onSubmit={onSubmit}>
      <h3 style={{ fontSize: 44 }}>Contact us</h3>
      <div className="two">
        <label>
          Name
          <input
            name="name"
            required
            autoComplete="name"
            disabled={submitting}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "cf-name-err" : undefined}
            className={fieldErrors.name ? "is-invalid" : undefined}
            onInput={() => clearFieldError("name")}
          />
          {fieldErrors.name ? (
            <span className="field-err" id="cf-name-err" role="alert">
              {fieldErrors.name}
            </span>
          ) : null}
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            disabled={submitting}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "cf-email-err" : undefined}
            className={fieldErrors.email ? "is-invalid" : undefined}
            onInput={() => clearFieldError("email")}
          />
          {fieldErrors.email ? (
            <span className="field-err" id="cf-email-err" role="alert">
              {fieldErrors.email}
            </span>
          ) : null}
        </label>
      </div>
      <label>
        Subject
        <input
          name="subject"
          autoComplete="off"
          disabled={submitting}
          onInput={() => clearFieldError("subject")}
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          required
          disabled={submitting}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "cf-message-err" : undefined}
          className={fieldErrors.message ? "is-invalid" : undefined}
          onInput={() => clearFieldError("message")}
        />
        {fieldErrors.message ? (
          <span className="field-err" id="cf-message-err" role="alert">
            {fieldErrors.message}
          </span>
        ) : null}
      </label>
      <button className="btn" type="submit" disabled={submitting} aria-busy={submitting}>
        Send message
      </button>
      <p className={noteClass} id="msg" role="status" aria-live="polite">
        {statusText}
      </p>
      <address>
        <strong>Mindexa Technologies Pvt Ltd</strong>
        <br />
        Plot 250, Street 6, Sector I-9/2, Industrial Estate,
        <br />
        Islamabad, Pakistan
        <br />
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
      </address>
    </form>
  );
}