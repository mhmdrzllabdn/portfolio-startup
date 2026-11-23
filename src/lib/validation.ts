export interface ValidationError {
  field: string;
  message: string;
}

// Reject CR/LF and ASCII control characters to prevent email/HTTP header injection
const HEADER_INJECTION_PATTERN = /[\r\n\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/;
const NULL_BYTE_PATTERN = /\x00/;

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  if (HEADER_INJECTION_PATTERN.test(trimmed)) {
    return false;
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(trimmed);
}

export function validateContactForm(data: {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (!data.name || typeof data.name !== "string" || data.name.trim().length < 2) {
    errors.name = "Name is required and must be at least 2 characters.";
  } else if (data.name.trim().length > 120) {
    errors.name = "Name must not exceed 120 characters.";
  } else if (HEADER_INJECTION_PATTERN.test(data.name)) {
    errors.name = "Name contains invalid control characters.";
  }

  if (!data.email || typeof data.email !== "string" || !validateEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  } else if (data.email.trim().length > 255) {
    errors.email = "Email address must not exceed 255 characters.";
  }

  if (!data.subject || typeof data.subject !== "string" || data.subject.trim().length < 3) {
    errors.subject = "Subject or project scope is required (min 3 characters).";
  } else if (data.subject.trim().length > 200) {
    errors.subject = "Subject must not exceed 200 characters.";
  } else if (HEADER_INJECTION_PATTERN.test(data.subject)) {
    errors.subject = "Subject contains invalid characters or line breaks.";
  }

  if (!data.message || typeof data.message !== "string" || data.message.trim().length < 10) {
    errors.message = "Message is required and must be at least 10 characters.";
  } else if (data.message.trim().length > 3000) {
    errors.message = "Message must not exceed 3000 characters.";
  } else if (NULL_BYTE_PATTERN.test(data.message)) {
    errors.message = "Message contains invalid characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
