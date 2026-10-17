import type { AdClick } from "@/lib/ad-click";
import { TRADES } from "@/lib/trades";

/**
 * Server-side only. Forwards one lead to the Timber webhook, exactly once (no
 * retries: a retry after a slow-but-successful call would create a duplicate).
 * Resolves true when Timber accepted it; never throws.
 */
export async function forwardToTimber(payload: {
  name: string;
  email: string;
  phone: string;
  address?: string;
  message?: string;
  projectDetails?: string;
  serviceType?: string;
  formPage: string;
  leadSource: string;
  adClick?: AdClick | null;
}): Promise<boolean> {
  try {
    const body = {
      name: payload.name,
      firstName: (payload.name || "").split(" ")[0] || "",
      lastName: (payload.name || "").split(" ").slice(1).join(" ") || "",
      email: payload.email,
      phone: payload.phone,
      address: payload.address || "",
      message: payload.message || payload.projectDetails || "",
      projectDetails: payload.message || payload.projectDetails || "",
      serviceType: payload.serviceType || "Water Damage Restoration",
      formSource: "flood-911.com",
      formPage: payload.formPage,
      leadSource: payload.leadSource,
      ...(payload.adClick ? { adClick: payload.adClick } : {}),
    };
    const res = await fetch(
      "https://gettimber.ai/api/webhooks/inbound/wh_k3x8gzpd9?companyId=CM0001",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(8000),
      },
    );
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.success !== false) {
      console.log("Lead sent to Timber:", data.leadId);
      return true;
    }
    console.warn("Timber:", data.error || res.status);
    return false;
  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    console.warn("Timber forward failed:", message);
    return false;
  }
}

export function formPageFromLanding(landingPage?: string) {
  if (!landingPage || landingPage === "dispatch" || landingPage === "contact") {
    return "/dispatch";
  }
  if (landingPage.startsWith("coverage-")) {
    return `/coverage/${landingPage.slice("coverage-".length)}`;
  }
  if (landingPage.startsWith("advice-")) {
    return `/advice/${landingPage.slice("advice-".length)}`;
  }
  if (TRADES.some((trade) => trade.slug === landingPage)) {
    return `/work/${landingPage}`;
  }
  return `/${landingPage}`;
}
