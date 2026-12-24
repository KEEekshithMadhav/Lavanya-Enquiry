import { consultantConfig } from "@/config/consultant";
import type { EnquiryFormValues } from "@/lib/validation";

/**
 * Generates a prefilled WhatsApp click-to-chat URL using the central consultant configuration.
 */
export function buildWhatsAppUrl(customMessage?: string): string {
  const digits = consultantConfig.whatsapp.phoneNumber.replace(/[^\d]/g, "");
  const message = customMessage?.trim() || consultantConfig.whatsapp.defaultMessage;
  const encodedText = encodeURIComponent(message);

  if (!digits) {
    return "#contact";
  }

  return `https://wa.me/${digits}?text=${encodedText}`;
}

/**
 * Formats an enquiry summary into a clean WhatsApp message for optional direct continuation.
 */
export function buildEnquiryWhatsAppMessage(values: Partial<EnquiryFormValues>): string {
  const lines: string[] = [
    consultantConfig.whatsapp.defaultMessage,
    "",
    "Enquiry Preferences:",
  ];

  if (values.fullName?.trim()) lines.push(`- Name: ${values.fullName.trim()}`);
  if (values.mobileNumber?.trim()) lines.push(`- Mobile: ${values.mobileNumber.trim()}`);
  if (values.propertyType) lines.push(`- Property Type: ${values.propertyType}`);
  if (values.preferredLocation?.trim()) {
    lines.push(`- Preferred Location: ${values.preferredLocation.trim()}`);
  }
  if (values.budgetRange) lines.push(`- Budget Range: ${values.budgetRange}`);
  if (values.enquiryType) lines.push(`- Enquiry Type: ${values.enquiryType}`);
  if (values.additionalMessage?.trim()) {
    lines.push(`- Notes: ${values.additionalMessage.trim()}`);
  }

  return lines.join("\n");
}
