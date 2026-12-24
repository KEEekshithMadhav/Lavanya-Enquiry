import { consultantConfig } from "@/config/consultant";
import { siteConfig } from "@/config/site";
import { normalizePhoneDigits, type ValidatedEnquiryData } from "@/lib/validation";

/**
 * Canonical row structure aligned with the Google Sheet columns
 * (Timestamp, Full Name, Mobile, Email, Budget Range, Purpose, Additional Details, Source)
 * and Apps Script Web App JSON parsing.
 */
export interface GoogleSheetsEnquiryRow {
  timestamp: string;
  submittedAtIso: string;
  consultant: string;
  consultantName: string;
  organization: string;
  source: string;
  sourceDomain: string;
  fullName: string;
  name: string;
  mobile: string;
  mobileNumber: string;
  mobileDigits: string;
  phone: string;
  email: string;
  propertyType: string;
  preferredLocation: string;
  budgetRange: string;
  budget: string;
  purpose: string;
  enquiryType: string;
  additionalDetails: string;
  details: string;
  additionalMessage: string;
  message: string;
  privacyConsent: boolean;
}

/**
 * Canonical lead payload prepared for future Wylto CRM integration.
 */
export interface WyltoCrmLeadPayload {
  name: string;
  phone: string;
  email?: string;
  source: string;
  assignedConsultant: string;
  tags: string[];
  customFields: {
    propertyType: string;
    preferredLocation: string;
    budgetRange: string;
    enquiryType: string;
    additionalMessage: string;
    privacyConsentAccepted: boolean;
  };
}

export interface EnquirySubmissionResult {
  status: "preview_validated" | "delivered" | "validation_error" | "error";
  delivered: boolean;
  headline: string;
  message: string;
  referenceCode?: string;
  integrationStatus: {
    googleSheetsConnected: boolean;
    wyltoCrmConnected: boolean;
  };
  fieldErrors?: Record<string, string[]>;
}

/**
 * Combines optional property preferences and free-text notes into a readable
 * Additional Details string for the Google Sheet column.
 */
function formatAdditionalDetails(data: ValidatedEnquiryData): string {
  const parts: string[] = [];
  if (data.propertyType) {
    parts.push(`Property Type: ${data.propertyType}`);
  }
  if (data.preferredLocation) {
    parts.push(`Preferred Location: ${data.preferredLocation}`);
  }
  if (data.additionalMessage) {
    parts.push(`Message: ${data.additionalMessage}`);
  }
  return parts.join(" | ");
}

/**
 * Builds normalized integration payloads for Google Sheets and future Wylto CRM adapters.
 */
export function buildIntegrationPayloads(
  data: ValidatedEnquiryData,
  submittedAtIso = new Date().toISOString()
): {
  googleSheetsRow: GoogleSheetsEnquiryRow;
  wyltoPayload: WyltoCrmLeadPayload;
} {
  const digits = normalizePhoneDigits(data.mobileNumber);
  const additionalDetails = formatAdditionalDetails(data);

  const googleSheetsRow: GoogleSheetsEnquiryRow = {
    timestamp: submittedAtIso,
    submittedAtIso,
    consultant: consultantConfig.name,
    consultantName: consultantConfig.name,
    organization: consultantConfig.organization,
    source: "lavanya.nexhouz.com",
    sourceDomain: siteConfig.domain,
    fullName: data.fullName,
    name: data.fullName,
    mobile: data.mobileNumber,
    mobileNumber: data.mobileNumber,
    mobileDigits: digits,
    phone: data.mobileNumber,
    email: data.email || "",
    propertyType: data.propertyType || "",
    preferredLocation: data.preferredLocation || "",
    budgetRange: data.budgetRange || "",
    budget: data.budgetRange || "",
    purpose: data.enquiryType || "",
    enquiryType: data.enquiryType || "",
    additionalDetails,
    details: additionalDetails,
    additionalMessage: data.additionalMessage || "",
    message: data.additionalMessage || "",
    privacyConsent: data.privacyConsent,
  };

  const wyltoPayload: WyltoCrmLeadPayload = {
    name: data.fullName,
    phone: digits,
    ...(data.email ? { email: data.email } : {}),
    source: siteConfig.domain,
    assignedConsultant: consultantConfig.name,
    tags: [
      "NexHouz",
      "Lavanya",
      ...(data.enquiryType ? [data.enquiryType] : []),
      ...(data.propertyType ? [data.propertyType] : []),
    ],
    customFields: {
      propertyType: data.propertyType || "",
      preferredLocation: data.preferredLocation || "",
      budgetRange: data.budgetRange || "",
      enquiryType: data.enquiryType || "",
      additionalMessage: data.additionalMessage || "",
      privacyConsentAccepted: data.privacyConsent,
    },
  };

  return { googleSheetsRow, wyltoPayload };
}

/**
 * Submits validated enquiry data to the Next.js API handler.
 */
export async function submitPropertyEnquiry(
  payload: ValidatedEnquiryData
): Promise<EnquirySubmissionResult> {
  const response = await fetch("/api/enquiries", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  const body = (await response.json().catch(() => null)) as EnquirySubmissionResult | null;

  if (!response.ok || !body) {
    return {
      status: body?.status ?? "error",
      delivered: false,
      headline: body?.headline ?? "Unable to Submit Enquiry",
      message:
        body?.message ??
        "We could not complete your enquiry submission right now. Please try again or reach out via WhatsApp.",
      integrationStatus: body?.integrationStatus ?? {
        googleSheetsConnected: siteConfig.integrations.googleSheets.enabled,
        wyltoCrmConnected: siteConfig.integrations.wyltoCrm.enabled,
      },
      fieldErrors: body?.fieldErrors,
    };
  }

  return body;
}
