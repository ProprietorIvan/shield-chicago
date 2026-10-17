import { readCookies, type AdClick } from "@/lib/ad-click";

/** First-party cookie (90 days) with the referrer and utm_* of the visitor's landing. */
export const LEAD_SOURCE_COOKIE = "f911_src";

const TIME_ZONE = "America/Chicago";

export type LeadSource = {
  referrer?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  landingPage?: string;
};

function str(value: unknown, max: number): string | undefined {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : undefined;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Server-side: referrer + utm_* captured on landing by <GoogleAdsTag />. */
export function readLeadSource(request: Request): LeadSource | null {
  const raw = readCookies(request.headers.get("cookie"))[LEAD_SOURCE_COOKIE];
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return {
      referrer: str(parsed.ref, 200),
      utmSource: str(parsed.utm_source, 100),
      utmMedium: str(parsed.utm_medium, 100),
      utmCampaign: str(parsed.utm_campaign, 100),
      landingPage: str(parsed.lp, 120),
    };
  } catch {
    return null;
  }
}

/** Subject prefix for the office notification. */
export function leadSourceSubjectPrefix(adClick: AdClick | null): string {
  return adClick ? "[Google Ads]" : "[Organic]";
}

function clickTime(iso?: string): string | undefined {
  if (!iso) return undefined;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return undefined;
  return `${date.toLocaleString("en-US", { timeZone: TIME_ZONE, dateStyle: "medium", timeStyle: "short" })} CT`;
}

/** The two lines shown at the very top of the office notification. */
export function leadSourceSummary(
  adClick: AdClick | null,
  source: LeadSource | null
): { headline: string; details: string[] } {
  if (adClick) {
    const [idName, id] = adClick.gclid
      ? ["gclid", adClick.gclid]
      : adClick.gbraid
        ? ["gbraid", adClick.gbraid]
        : ["wbraid", adClick.wbraid || ""];
    return {
      headline: "PAID — Google Ads click",
      details: [
        `Landing page: ${adClick.landingPage || source?.landingPage || "unknown"}`,
        `Clicked: ${clickTime(adClick.clickedAt) || "unknown"}`,
        `${idName}: ${id.slice(0, 12)}…`,
      ],
    };
  }
  const details = [`Referrer: ${source?.referrer || "none (direct)"}`];
  if (source?.utmSource) details.push(`utm_source: ${source.utmSource}`);
  if (source?.utmMedium) details.push(`utm_medium: ${source.utmMedium}`);
  if (source?.utmCampaign) details.push(`utm_campaign: ${source.utmCampaign}`);
  if (source?.landingPage) details.push(`Landing page: ${source.landingPage}`);
  return { headline: "Not from an ad — organic / direct", details };
}

/** Email-safe banner block for the top of the office notification. */
export function leadSourceBannerHtml(adClick: AdClick | null, source: LeadSource | null): string {
  const { headline, details } = leadSourceSummary(adClick, source);
  const colors = adClick
    ? { background: "#e6f4ea", border: "#137333", text: "#0d5a26" }
    : { background: "#f1f3f4", border: "#5f6368", text: "#202124" };
  return `<div style="padding:14px 24px;background:${colors.background};border-bottom:3px solid ${colors.border};text-align:left;font-family:Arial,Helvetica,sans-serif;">
            <p style="margin:0;font-size:17px;font-weight:800;color:${colors.text};text-align:left;">${escapeHtml(headline)}</p>
            <p style="margin:4px 0 0;font-size:13px;line-height:1.5;color:#3c4043;text-align:left;">${details.map(escapeHtml).join(" · ")}</p>
          </div>`;
}
