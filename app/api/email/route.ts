import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { readAdClick } from "@/lib/ad-click";
import { formPageFromLanding, forwardToTimber } from "@/lib/forward-to-timber";
import { claimLead, leadFingerprint, releaseLead, spamReason } from "@/lib/lead-guard";
import { emailSubject, generateLeadEmail } from "@/lib/lead-email";
import { leadSourceBannerHtml, leadSourceSubjectPrefix, readLeadSource } from "@/lib/lead-source";

export const runtime = "nodejs";

type LeadBody = {
  name?: string;
  phone?: string;
  email?: string;
  address?: string;
  projectDetails?: string;
  customerType?: string;
  landingPage?: string;
  facilityType?: string;
  projectSize?: string;
  businessType?: string;
  propertySize?: string;
};

export async function POST(request: Request) {
  const body = ((await request.json().catch(() => null)) || {}) as LeadBody & Record<string, unknown>;
  const name = String(body.name ?? "").trim();
  const email = String(body.email ?? "").trim();
  const phone = String(body.phone ?? "").trim();
  const address = String(body.address ?? "").trim();
  const projectDetails = String(body.projectDetails ?? "").trim();
  const customerType = String(body.customerType ?? "").trim();
  const landingPage = String(body.landingPage ?? "").trim();
  const facilityType = String(body.facilityType || body.businessType || "").trim();
  const projectSize = String(body.projectSize || body.propertySize || "").trim();

  // Bots get a normal-looking success so they move on; nothing is sent or forwarded.
  const spam = spamReason(body, { message: projectDetails, phone });
  if (spam) {
    console.warn(`Dropped spam submission (${spam}) from ${landingPage || "unknown page"}`);
    return NextResponse.json({ success: true });
  }

  if (!name || !email || !phone || !address) {
    return NextResponse.json(
      { error: "Missing required fields: name, email, phone, and address are required." },
      { status: 400 },
    );
  }

  const fingerprint = leadFingerprint({ email, phone, message: projectDetails });
  if (!claimLead(fingerprint)) {
    console.warn(`Dropped duplicate submission from ${landingPage || "unknown page"}`);
    return NextResponse.json({ success: true });
  }

  const adClick = readAdClick(request);
  const leadSource = readLeadSource(request);

  // Timber first, and independent of SMTP: a mail outage must never lose the lead.
  const forwarded = await forwardToTimber({
    name,
    email,
    phone,
    address,
    projectDetails,
    serviceType: facilityType || (landingPage ? `${landingPage} services` : "General"),
    formPage: formPageFromLanding(landingPage || undefined),
    leadSource: "Shield Chicago Website Form",
    adClick,
  });

  const emailed = await sendOfficeEmail({
    subject: `${leadSourceSubjectPrefix(adClick)} ${emailSubject(landingPage || undefined)}`,
    html: generateLeadEmail(
      {
        name,
        email,
        phone,
        address,
        projectDetails,
        facilityType: facilityType || undefined,
        projectSize: projectSize || undefined,
        customerType: customerType || undefined,
        landingPage: landingPage || undefined,
      },
      leadSourceBannerHtml(adClick, leadSource),
    ),
  });

  if (!forwarded && !emailed) {
    // Nothing captured the lead: free the fingerprint so the visitor's retry goes through.
    releaseLead(fingerprint);
    return NextResponse.json(
      { error: "Failed to send your request. Please call us." },
      { status: 500 },
    );
  }

  return NextResponse.json({ success: true, message: "Lead received" });
}

/** Office notification. Resolves true when it went out; never throws. */
async function sendOfficeEmail({ subject, html }: { subject: string; html: string }) {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASSWORD;
  const smtpFrom = process.env.SMTP_FROM || smtpUser;

  if (!smtpUser || !smtpPass) {
    console.error("Missing SMTP credentials: SMTP_USER and SMTP_PASSWORD must be set");
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });
    await transporter.sendMail({ from: smtpFrom, to: smtpUser, subject, html });
    return true;
  } catch (error) {
    console.error("Office lead email failed:", error);
    return false;
  }
}
