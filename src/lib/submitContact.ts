const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export type ContactSubmission = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactSubmitResult =
  | { ok: true }
  | { ok: false; reason: "not-configured" | "request-failed" };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function submitContactForm(
  values: ContactSubmission,
): Promise<ContactSubmitResult> {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY?.trim();

  if (!accessKey) {
    return { ok: false, reason: "not-configured" };
  }

  try {
    const response = await fetch(WEB3FORMS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: accessKey,
        name: values.name,
        email: values.email,
        subject: values.subject,
        message: values.message,
      }),
    });

    const data: unknown = await response.json().catch(() => null);
    if (!response.ok || !isRecord(data) || data.success !== true) {
      return { ok: false, reason: "request-failed" };
    }

    return { ok: true };
  } catch {
    return { ok: false, reason: "request-failed" };
  }
}
