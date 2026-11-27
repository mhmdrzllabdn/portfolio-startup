export interface ValidationError {
  field: string;
  message: string;
}

// Reject CR/LF, C0/C1 control chars, and Unicode BiDi override / Trojan Source characters
const HEADER_AND_BIDI_INJECTION_PATTERN =
  /[\r\n\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F\u202A-\u202E\u2066-\u2069]/;

// Reject null bytes, non-newline C0/C1 control chars, and BiDi spoofing in multiline messages
const MESSAGE_UNSAFE_CHARS_PATTERN =
  /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F\u202A-\u202E\u2066-\u2069]/;

// Linear-time (O(n), zero backtracking ReDoS) strict ASCII email pattern
const SAFE_EMAIL_LOCAL_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+$/;
const SAFE_EMAIL_LABEL_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?$/;

export function validateEmail(email: string): boolean {
  const trimmed = email.trim();
  // Enforce hard length bound BEFORE pattern checks to prevent CPU exhaustion
  if (trimmed.length < 5 || trimmed.length > 254) {
    return false;
  }
  if (HEADER_AND_BIDI_INJECTION_PATTERN.test(trimmed)) {
    return false;
  }

  const atIdx = trimmed.indexOf("@");
  if (atIdx <= 0 || atIdx !== trimmed.lastIndexOf("@")) {
    return false;
  }

  const local = trimmed.slice(0, atIdx);
  const domain = trimmed.slice(atIdx + 1);

  if (
    local.length === 0 ||
    local.length > 64 ||
    local.startsWith(".") ||
    local.endsWith(".") ||
    local.includes("..") ||
    !SAFE_EMAIL_LOCAL_PATTERN.test(local)
  ) {
    return false;
  }

  if (domain.length < 3 || domain.length > 253 || !domain.includes(".")) {
    return false;
  }

  const labels = domain.split(".");
  if (labels.some((lbl) => lbl.length === 0 || !SAFE_EMAIL_LABEL_PATTERN.test(lbl))) {
    return false;
  }

  const tld = labels[labels.length - 1];
  return tld.length >= 2 && /^[a-zA-Z]{2,63}$/.test(tld);
}

export function validateContactForm(data: {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
}): { isValid: boolean; errors: Record<string, string> } {
  const errors: Record<string, string> = {};

  if (typeof data.name !== "string") {
    errors.name = "Name is required and must be at least 2 characters.";
  } else if (data.name.length > 200 || data.name.trim().length > 120) {
    errors.name = "Name must not exceed 120 characters.";
  } else if (HEADER_AND_BIDI_INJECTION_PATTERN.test(data.name)) {
    errors.name = "Name contains invalid control characters.";
  } else if (data.name.normalize("NFKC").trim().length < 2) {
    errors.name = "Name is required and must be at least 2 characters.";
  }

  if (typeof data.email !== "string") {
    errors.email = "Please enter a valid email address.";
  } else if (data.email.length > 300 || data.email.trim().length > 254) {
    errors.email = "Email address must not exceed 254 characters.";
  } else if (!validateEmail(data.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (typeof data.subject !== "string") {
    errors.subject = "Subject or project scope is required (min 3 characters).";
  } else if (data.subject.length > 300 || data.subject.trim().length > 200) {
    errors.subject = "Subject must not exceed 200 characters.";
  } else if (HEADER_AND_BIDI_INJECTION_PATTERN.test(data.subject)) {
    errors.subject = "Subject contains invalid characters or line breaks.";
  } else if (data.subject.normalize("NFKC").trim().length < 3) {
    errors.subject = "Subject or project scope is required (min 3 characters).";
  }

  if (typeof data.message !== "string") {
    errors.message = "Message is required and must be at least 10 characters.";
  } else if (data.message.length > 3500 || data.message.trim().length > 3000) {
    errors.message = "Message must not exceed 3000 characters.";
  } else if (MESSAGE_UNSAFE_CHARS_PATTERN.test(data.message)) {
    errors.message = "Message contains invalid control characters.";
  } else if (data.message.normalize("NFKC").trim().length < 10) {
    errors.message = "Message is required and must be at least 10 characters.";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
