import { HONEYPOT_FIELD } from "@/lib/lead-guard";

const inFlight = new WeakSet<HTMLFormElement>();

/**
 * Posts a lead form once. While the request is in flight the form's submit
 * buttons are disabled and any further submit of the same form (double-click,
 * Enter + click, impatient re-taps while email sends) resolves to null without
 * a request, so one visitor action creates exactly one lead.
 */
export async function submitLead(
  form: HTMLFormElement,
  payload: Record<string, unknown>,
  endpoint = "/api/email"
): Promise<Response | null> {
  if (inFlight.has(form)) return null;
  inFlight.add(form);

  const buttons = Array.from(
    form.querySelectorAll<HTMLButtonElement | HTMLInputElement>(
      'button:not([type="button"]):not([type="reset"]), input[type="submit"]'
    )
  );
  buttons.forEach((button) => (button.disabled = true));
  form.setAttribute("aria-busy", "true");

  const trap = new FormData(form).get(HONEYPOT_FIELD);
  try {
    return await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        [HONEYPOT_FIELD]: typeof trap === "string" ? trap : "",
      }),
    });
  } finally {
    inFlight.delete(form);
    buttons.forEach((button) => (button.disabled = false));
    form.removeAttribute("aria-busy");
  }
}

/** True when a bot filled an on-page honeypot; skip ad conversions for it. */
export function honeypotTripped(): boolean {
  if (typeof document === "undefined") return false;
  return Array.from(
    document.querySelectorAll<HTMLInputElement>(`input[name="${HONEYPOT_FIELD}"]`)
  ).some((input) => input.value.trim() !== "");
}
