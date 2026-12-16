const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactFieldValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export type ContactFieldErrors = Partial<Record<keyof ContactFieldValues, string>>;

export function validateContactFields(raw: ContactFieldValues): {
  errors: ContactFieldErrors;
  values: ContactFieldValues;
} {
  const values: ContactFieldValues = {
    name: raw.name.trim(),
    email: raw.email.trim(),
    subject: raw.subject.trim(),
    message: raw.message.trim(),
  };

  const errors: ContactFieldErrors = {};

  if (!values.name) {
    errors.name = "Enter your name.";
  }

  if (!values.email) {
    errors.email = "Enter your email.";
  } else if (!EMAIL_PATTERN.test(values.email)) {
    errors.email = "Invalid email.";
  }

  if (!values.message) {
    errors.message = "Enter a message.";
  }

  return { errors, values };
}