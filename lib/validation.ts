import { z } from "zod";

export const PROPERTY_TYPES = [
  "Residential Plot",
  "Apartment",
  "Independent Villa",
  "Commercial Property",
  "Other",
] as const;

export const BUDGET_RANGES = [
  "Below ₹30 Lakhs",
  "₹30–50 Lakhs",
  "₹50–75 Lakhs",
  "₹75 Lakhs–₹1 Crore",
  "₹1–2 Crores",
  "₹2 Crores and Above",
  "Not Decided",
] as const;

export const ENQUIRY_TYPES = [
  "Buying",
  "Investment",
  "General Enquiry",
] as const;

export type PropertyTypeOption = (typeof PROPERTY_TYPES)[number];
export type BudgetRangeOption = (typeof BUDGET_RANGES)[number];
export type EnquiryTypeOption = (typeof ENQUIRY_TYPES)[number];

/**
 * Normalizes a phone input to digits only for consistent validation and CRM formatting.
 */
export function normalizePhoneDigits(input: string): string {
  return input.replace(/[^\d]/g, "");
}

/**
 * Validates Indian mobile numbers (10 digits starting 6-9, with optional 91 or 0 prefix)
 * as well as standard international E.164 numbers (10 to 15 digits with non-uniform digits).
 */
export function isValidMobileNumber(rawValue: string): boolean {
  const trimmed = rawValue.trim();
  if (!trimmed) return false;

  // Allow only digits, spaces, hyphens, parentheses, and a single leading '+'
  if (!/^\+?[\d\s()-]+$/.test(trimmed)) {
    return false;
  }

  const digits = normalizePhoneDigits(trimmed);

  // Reject uniform placeholder sequences such as 0000000000 or 9999999999
  if (/^(\d)\1+$/.test(digits)) {
    return false;
  }

  // Indian local 10-digit mobile number starting 6-9
  if (/^[6-9]\d{9}$/.test(digits)) {
    return true;
  }

  // Indian number with leading 0 (e.g. 09876543210)
  if (/^0[6-9]\d{9}$/.test(digits)) {
    return true;
  }

  // Indian number with 91 country code
  if (/^91[6-9]\d{9}$/.test(digits)) {
    return true;
  }

  // General international E.164 number when '+' is provided (10 to 15 digits)
  if (trimmed.startsWith("+") && digits.length >= 10 && digits.length <= 15) {
    return true;
  }

  return false;
}

const optionalEmailSchema = z
  .string()
  .trim()
  .max(160, "Email address must be 160 characters or fewer.")
  .refine(
    (value) => value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value),
    {
      message: "Please enter a valid email address (for example, name@example.com).",
    }
  );

export const enquirySchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Full name must be 100 characters or fewer."),
  mobileNumber: z
    .string()
    .trim()
    .min(1, "Mobile number is required.")
    .refine(isValidMobileNumber, {
      message:
        "Please enter a valid 10-digit mobile number (or include country code, e.g. +91).",
    }),
  email: optionalEmailSchema,
  propertyType: z
    .union([z.literal(""), z.enum(PROPERTY_TYPES)])
    .optional()
    .default(""),
  preferredLocation: z
    .string()
    .trim()
    .max(120, "Preferred location must be 120 characters or fewer.")
    .optional()
    .default(""),
  budgetRange: z
    .union([z.literal(""), z.enum(BUDGET_RANGES)])
    .optional()
    .default(""),
  enquiryType: z
    .union([z.literal(""), z.enum(ENQUIRY_TYPES)])
    .optional()
    .default(""),
  additionalMessage: z
    .string()
    .trim()
    .max(1000, "Additional message must be 1,000 characters or fewer.")
    .optional()
    .default(""),
  privacyConsent: z.boolean().refine((accepted) => accepted === true, {
    message: "Please confirm your privacy consent before proceeding.",
  }),
});

export type EnquiryFormValues = z.input<typeof enquirySchema>;
export type ValidatedEnquiryData = z.output<typeof enquirySchema>;
