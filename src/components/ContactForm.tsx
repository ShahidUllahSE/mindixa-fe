"use client";

import { CONTACT_EMAIL } from "@/lib/contact";
import { submitContactForm } from "@/lib/submitContact";
import {
  type ContactFieldErrors,
  validateContactFields,
} from "@/lib/validateContact";
import { FormEvent, useCallback, useRef, useState } from "react";

type StatusKind = "info" | "loading" | "success" | "error";

const INITIAL_STATUS = "We reply by email to the address you enter.";
const SEND_ERROR = `We could not send your message. Please try again, or email ${CONTACT_EMAIL} directly.`;

export default function ContactForm() {
  const [fieldErrors, setFieldErrors] = useState<ContactFieldErrors>({});
  const [statusKind, setStatusKind] = useState<StatusKind>("info");
  const [statusText, setStatusText] = useState(INITIAL_STATUS);
  const [submitting, setSubmitting] = useState(false);
  const submittingRef = useRef(false);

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
    if (submittingRef.current) return;

    const form = ev.currentTarget;
    const raw = {
      name: (form.elements.namedItem("name") as HTMLInputElement).value,
      email: (form.elements.namedItem("email") as HTMLInputElement).value,
      subject: (form.elements.namedItem("subject") as HTMLInputElement).value,
      message: (form.elements.namedItem("message") as HTMLTextAreaElement).value,
    };

    const { errors, values } = validateContactFields(raw);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setStatusKind("error");
      setStatusText("Please fix the highlighted fields and try again.");
      return;
    }

    setFieldErrors({});
    submittingRef.current = true;
    setSubmitting(true);
    setStatusKind("loading");
    setStatusText("Sending your message…");

    try {
      const result = await submitContactForm(values);

      if (result.ok) {
        form.reset();
        setStatusKind("success");
        setStatusText(
          "Your message has been sent. We will reply to the email address you provided.",
        );
        return;
      }

      setStatusKind("error");
      setStatusText(
        result.reason === "not-configured"
          ? `The contact form is unavailable right now. Please email ${CONTACT_EMAIL} directly.`
          : SEND_ERROR,
      );
    } catch {
      setStatusKind("error");
      setStatusText(SEND_ERROR);
    } finally {
      submittingRef.current = false;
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