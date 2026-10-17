/**
 * Spam and duplicate guards for lead submissions. Pure functions, no Node deps:
 * the API route uses all of it, the browser only needs HONEYPOT_FIELD.
 */

/** Off-screen trap input rendered by <HoneypotField />. People never fill it; form bots do. */
export const HONEYPOT_FIELD = "company_website";

const URL_PATTERN = /(?:https?:\/\/|www\.)[^\s<>"']+/gi;
const PHONE_PATTERN = /(?:\+?\d[\s().-]*){10,}/;

function text(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/**
 * Why this submission is obvious spam, or null if it looks real. Spam gets a
 * 200 `{ success: true }` so the bot moves on, but nothing is emailed or forwarded.
 */
export function spamReason(
  body: Record<string, unknown> | undefined,
  fields: { message?: unknown; phone?: unknown }
): string | null {
  if (text(body?.[HONEYPOT_FIELD]).trim()) return "honeypot";
  const message = text(fields.message);
  const links = message.match(URL_PATTERN)?.length ?? 0;
  if (links >= 2) {
    const phoneDigits = text(fields.phone).replace(/\D/g, "");
    if (phoneDigits.length < 10 && !PHONE_PATTERN.test(message)) {
      return "links-without-phone";
    }
  }
  return null;
}

const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;
const recentLeads = new Map<string, number>();

/** Same person + same message, normalised, for the duplicate window. */
export function leadFingerprint(fields: {
  email?: unknown;
  phone?: unknown;
  message?: unknown;
}): string {
  return [
    text(fields.email).trim().toLowerCase(),
    text(fields.phone).replace(/\D/g, ""),
    text(fields.message).trim().toLowerCase().replace(/\s+/g, " ").slice(0, 500),
  ].join("|");
}

/**
 * Best-effort backstop for resubmits that reach the same warm server instance:
 * false when an identical lead was accepted in the last two minutes. The real
 * double-submit fix is client-side (lib/submit-lead); Timber also dedupes.
 */
export function claimLead(fingerprint: string): boolean {
  const now = Date.now();
  recentLeads.forEach((at, key) => {
    if (now - at > DUPLICATE_WINDOW_MS) recentLeads.delete(key);
  });
  if (recentLeads.has(fingerprint)) return false;
  recentLeads.set(fingerprint, now);
  return true;
}

/** Give the fingerprint back when the lead could not be delivered, so a retry goes through. */
export function releaseLead(fingerprint: string): void {
  recentLeads.delete(fingerprint);
}
