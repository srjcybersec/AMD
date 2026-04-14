import DOMPurify from "dompurify";

export function sanitizeInput(value) {
  return DOMPurify.sanitize(String(value ?? "")).trim();
}
