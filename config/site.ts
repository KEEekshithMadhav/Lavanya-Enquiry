export interface SiteConfig {
  name: string;
  title: string;
  description: string;
  domain: string;
  locale: string;
  copyrightYear: number;
  logo: {
    /** Single replaceable asset path for the NexHouz brand mark */
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  heroImage: {
    src: string;
    alt: string;
  };
  navigation: readonly {
    label: string;
    href: string;
  }[];
  integrations: {
    googleSheets: {
      enabled: boolean;
      webhookUrl: string;
      targetStage: string;
    };
    wyltoCrm: {
      enabled: boolean;
      targetStage: string;
    };
  };
}

const DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbzs_GH7hhcxvlUPIl3Cc4n0KZshblCDawMJH3TqDGROb4ec5zNp1GP84-MZfvm2h2G4/exec";

const configuredGoogleSheetsUrl =
  process.env.GOOGLE_SHEETS_WEBHOOK_URL?.trim() ||
  DEFAULT_GOOGLE_SHEETS_WEBHOOK_URL;

export const siteConfig: SiteConfig = {
  name: "NexHouz",
  title: "Lavanya | NexHouz Property Enquiry",
  description:
    "Connect with Lavanya at NexHouz for personalized property guidance across residential plots, apartments, independent villas, and commercial opportunities.",
  domain: "https://lavanya.nexhouz.com",
  locale: "en_IN",
  copyrightYear: 2026,
  logo: {
    src: "/images/nexhouz-logo.png",
    alt: "NexHouz",
    width: 1385,
    height: 624,
  },
  heroImage: {
    src: "/images/hero-residence.jpg",
    alt: "Contemporary limestone and glass residential villa courtyard in soft morning light",
  },
  navigation: [
    { label: "Advisory", href: "#assistance" },
    { label: "Enquiry Form", href: "#enquiry" },
    { label: "Why NexHouz", href: "#guidance" },
    { label: "Contact", href: "#contact" },
  ],
  integrations: {
    googleSheets: {
      enabled: Boolean(configuredGoogleSheetsUrl),
      webhookUrl: configuredGoogleSheetsUrl,
      targetStage: "Google Apps Script — Sheet lead logging active",
    },
    wyltoCrm: {
      enabled: false,
      targetStage: "Stage 2 — Wylto CRM pipeline sync",
    },
  },
};
