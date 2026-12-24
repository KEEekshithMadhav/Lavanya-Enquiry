export interface ConsultantConfig {
  name: string;
  title: string;
  organization: string;
  domain: string;
  whatsapp: {
    /**
     * Central WhatsApp number configuration.
     * Include country code without '+' or spaces (e.g. "919876543210").
     * Currently uses a placeholder until Lavanya's actual number is provided.
     */
    phoneNumber: string;
    isPlaceholder: boolean;
    defaultMessage: string;
  };
  contact: {
    phoneDisplay: string;
    emailDisplay: string;
    locationDisplay: string;
    availabilityDisplay: string;
    hasConfiguredPhone: boolean;
    hasConfiguredEmail: boolean;
    hasConfiguredLocation: boolean;
  };
}

const configuredWhatsApp = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "";
const configuredPhone = process.env.NEXT_PUBLIC_CONSULTANT_PHONE?.trim() ?? "";
const configuredEmail = process.env.NEXT_PUBLIC_CONSULTANT_EMAIL?.trim() ?? "";
const configuredOffice = process.env.NEXT_PUBLIC_CONSULTANT_OFFICE?.trim() ?? "";
const configuredHours = process.env.NEXT_PUBLIC_CONSULTANT_HOURS?.trim() ?? "";

export const consultantConfig: ConsultantConfig = {
  name: "Lavanya",
  title: "Property Consultant",
  organization: "NexHouz",
  domain: "https://lavanya.nexhouz.com",
  whatsapp: {
    // Placeholder number until official consultant WhatsApp contact is confirmed
    phoneNumber: configuredWhatsApp || "910000000000",
    isPlaceholder: !configuredWhatsApp,
    defaultMessage:
      "Hello Lavanya, I visited the NexHouz enquiry website and would like to know more about property opportunities.",
  },
  contact: {
    phoneDisplay: configuredPhone || "Contact number to be configured",
    emailDisplay: configuredEmail || "Email address to be configured",
    locationDisplay: configuredOffice || "Advisory desk details to be configured",
    availabilityDisplay: configuredHours || "By enquiry & scheduled consultation",
    hasConfiguredPhone: Boolean(configuredPhone),
    hasConfiguredEmail: Boolean(configuredEmail),
    hasConfiguredLocation: Boolean(configuredOffice),
  },
};
