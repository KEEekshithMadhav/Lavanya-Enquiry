"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Info,
  Loader2,
  RotateCcw,
} from "lucide-react";
import { type FormEvent, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import {
  submitPropertyEnquiry,
  type EnquirySubmissionResult,
} from "@/lib/enquiry-service";
import {
  BUDGET_RANGES,
  ENQUIRY_TYPES,
  PROPERTY_TYPES,
  enquirySchema,
  type EnquiryFormValues,
  type ValidatedEnquiryData,
} from "@/lib/validation";
import { buildEnquiryWhatsAppMessage } from "@/lib/whatsapp";

const inputBaseClass =
  "w-full min-h-[46px] rounded-sm border bg-white px-3.5 py-2.5 text-base sm:text-sm text-[#1B1A18] placeholder:text-[#8A837A] transition-colors focus:outline-none focus:ring-2";

function getFieldClass(hasError: boolean): string {
  return hasError
    ? `${inputBaseClass} border-[#B42318] focus:border-[#B42318] focus:ring-[#B42318]/15`
    : `${inputBaseClass} border-[#D6CFC2] hover:border-[#B8AF9F] focus:border-[#1E354D] focus:ring-[#1E354D]/15`;
}

export function EnquiryForm() {
  const submittingLockRef = useRef(false);
  const [submissionResult, setSubmissionResult] =
    useState<EnquirySubmissionResult | null>(null);
  const [validatedSnapshot, setValidatedSnapshot] =
    useState<ValidatedEnquiryData | null>(null);
  const [submitErrorBanner, setSubmitErrorBanner] = useState<string | null>(
    null
  );

  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryFormValues, unknown, ValidatedEnquiryData>({
    resolver: zodResolver(enquirySchema),
    mode: "onBlur",
    reValidateMode: "onChange",
    defaultValues: {
      fullName: "",
      mobileNumber: "",
      email: "",
      propertyType: "",
      preferredLocation: "",
      budgetRange: "",
      enquiryType: "",
      additionalMessage: "",
      privacyConsent: false,
    },
  });

  const onSubmit = async (data: ValidatedEnquiryData) => {
    setSubmitErrorBanner(null);

    try {
      const result = await submitPropertyEnquiry(data);

      if (result.status === "validation_error" && result.fieldErrors) {
        for (const [field, messages] of Object.entries(result.fieldErrors)) {
          if (messages?.[0] && field !== "form") {
            setError(field as keyof EnquiryFormValues, {
              type: "server",
              message: messages[0],
            });
          }
        }
        setSubmitErrorBanner(result.message);
        return;
      }

      if (result.status === "error") {
        setSubmitErrorBanner(result.message);
        return;
      }

      setValidatedSnapshot(data);
      setSubmissionResult(result);
    } catch {
      setSubmitErrorBanner(
        "A network error prevented validating your enquiry. Please check your connection and try again."
      );
    }
  };

  const handleFormSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submittingLockRef.current || isSubmitting) return;
    submittingLockRef.current = true;
    try {
      await handleSubmit(onSubmit)(event);
    } finally {
      submittingLockRef.current = false;
    }
  };

  const handleResetToForm = () => {
    setSubmissionResult(null);
    setValidatedSnapshot(null);
    setSubmitErrorBanner(null);
    reset();
  };

  return (
    <section
      id="enquiry"
      aria-labelledby="enquiry-heading"
      className="border-b border-[#E5DFD3] bg-[#FAF8F4] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#706A62]">
            <span className="h-px w-7 bg-[#9E7B42]" aria-hidden="true" />
            <span>Property Enquiry</span>
            <span className="h-px w-7 bg-[#9E7B42]" aria-hidden="true" />
          </div>

          <h2
            id="enquiry-heading"
            className="font-serif text-3xl font-semibold tracking-tight text-[#1B1A18] sm:text-4xl lg:text-[2.6rem]"
          >
            Tell Us What You&apos;re Looking For
          </h2>

          <p className="mx-auto max-w-xl text-base leading-relaxed text-[#4E4A44]">
            Share your property preferences and our team will get in touch with
            you.
          </p>
        </div>

        <div className="mt-10 rounded-sm border border-[#DFD7C8] bg-white p-5 sm:p-10 lg:p-12">
          {submissionResult && validatedSnapshot ? (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              role="status"
              aria-live="polite"
              className="space-y-6"
            >
              {/* Submission status banner */}
              <div
                className={`rounded-sm border p-5 sm:p-6 ${
                  submissionResult.delivered
                    ? "border-[#16533D]/30 bg-[#F4F9F6]"
                    : "border-[#9E7B42]/40 bg-[#FAF8F4]"
                }`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border bg-white ${
                      submissionResult.delivered
                        ? "border-[#16533D]/30 text-[#16533D]"
                        : "border-[#9E7B42]/35 text-[#9E7B42]"
                    }`}
                  >
                    <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  </span>

                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`inline-flex items-center rounded-sm border bg-white px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] ${
                          submissionResult.delivered
                            ? "border-[#16533D]/25 text-[#16533D]"
                            : "border-[#DFD7C8] text-[#9E7B42]"
                        }`}
                      >
                        {submissionResult.delivered
                          ? "Enquiry Received"
                          : "Preview Stage • Not Yet Delivered"}
                      </span>
                      {submissionResult.referenceCode && (
                        <span className="text-xs font-medium text-[#706A62]">
                          Ref: {submissionResult.referenceCode}
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-[#1B1A18]">
                      {submissionResult.headline}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#4E4A44]">
                      {submissionResult.message}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-start gap-2.5 border-t border-[#E5DFD3] pt-4 text-xs text-[#5E5850]">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1E354D]"
                    aria-hidden="true"
                  />
                  <p>
                    {submissionResult.delivered
                      ? "Your enquiry details have been logged for Lavanya at NexHouz. For immediate assistance, you may also connect directly on WhatsApp below."
                      : `Integration readiness: Google Sheets (${
                          submissionResult.integrationStatus.googleSheetsConnected
                            ? "Connected"
                            : "Pending"
                        }) • Wylto CRM (${
                          submissionResult.integrationStatus.wyltoCrmConnected
                            ? "Connected"
                            : "Pending Stage 2"
                        }).`}
                  </p>
                </div>
              </div>

              {/* Validated summary preview */}
              <div className="rounded-sm border border-[#E5DFD3] bg-white p-5 sm:p-6">
                <h4 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#706A62]">
                  Submitted Requirement Summary
                </h4>

                <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 text-sm sm:grid-cols-2">
                  <div>
                    <dt className="text-xs text-[#706A62]">Full Name</dt>
                    <dd className="mt-0.5 font-medium text-[#1B1A18]">
                      {validatedSnapshot.fullName}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#706A62]">Mobile Number</dt>
                    <dd className="mt-0.5 font-medium text-[#1B1A18]">
                      {validatedSnapshot.mobileNumber}
                    </dd>
                  </div>
                  {validatedSnapshot.email && (
                    <div>
                      <dt className="text-xs text-[#706A62]">Email Address</dt>
                      <dd className="mt-0.5 font-medium text-[#1B1A18]">
                        {validatedSnapshot.email}
                      </dd>
                    </div>
                  )}
                  {validatedSnapshot.propertyType && (
                    <div>
                      <dt className="text-xs text-[#706A62]">Property Type</dt>
                      <dd className="mt-0.5 font-medium text-[#1B1A18]">
                        {validatedSnapshot.propertyType}
                      </dd>
                    </div>
                  )}
                  {validatedSnapshot.preferredLocation && (
                    <div>
                      <dt className="text-xs text-[#706A62]">
                        Preferred Location
                      </dt>
                      <dd className="mt-0.5 font-medium text-[#1B1A18]">
                        {validatedSnapshot.preferredLocation}
                      </dd>
                    </div>
                  )}
                  {validatedSnapshot.budgetRange && (
                    <div>
                      <dt className="text-xs text-[#706A62]">Budget Range</dt>
                      <dd className="mt-0.5 font-medium text-[#1B1A18]">
                        {validatedSnapshot.budgetRange}
                      </dd>
                    </div>
                  )}
                  {validatedSnapshot.enquiryType && (
                    <div>
                      <dt className="text-xs text-[#706A62]">Enquiry Type</dt>
                      <dd className="mt-0.5 font-medium text-[#1B1A18]">
                        {validatedSnapshot.enquiryType}
                      </dd>
                    </div>
                  )}
                </dl>

                {validatedSnapshot.additionalMessage && (
                  <div className="mt-4 border-t border-[#EFE9DD] pt-3 text-sm">
                    <p className="text-xs text-[#706A62]">Additional Message</p>
                    <p className="mt-1 whitespace-pre-line text-[#4E4A44]">
                      {validatedSnapshot.additionalMessage}
                    </p>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <WhatsAppButton
                  label="Share Enquiry on WhatsApp"
                  customMessage={buildEnquiryWhatsAppMessage(validatedSnapshot)}
                  variant="solid"
                  size="md"
                />

                <button
                  type="button"
                  onClick={handleResetToForm}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-[#D6CFC2] bg-white px-5 py-2.5 text-sm font-medium text-[#1B1A18] transition-colors hover:bg-[#FAF8F4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/35"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Submit Another Enquiry</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <form
              noValidate
              onSubmit={handleFormSubmit}
              className="space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFE9DD] pb-4 text-xs text-[#706A62]">
                <span>Please complete your preferences below.</span>
                <span>
                  Fields marked <span className="text-[#B42318]">*</span> are
                  required
                </span>
              </div>

              {submitErrorBanner && (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-sm border border-[#B42318]/35 bg-[#FEF3F2] p-4 text-sm text-[#7A271A]"
                >
                  <AlertCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B42318]"
                    aria-hidden="true"
                  />
                  <p>{submitErrorBanner}</p>
                </div>
              )}

              <div className="grid grid-cols-1 gap-x-6 gap-y-5 md:grid-cols-2">
                {/* 1. Full Name – Required */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-medium text-[#1B1A18]"
                  >
                    Full Name{" "}
                    <span className="text-[#B42318]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    aria-required="true"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "fullName-error" : undefined
                    }
                    placeholder="Enter your full name"
                    className={`mt-1.5 ${getFieldClass(Boolean(errors.fullName))}`}
                    {...register("fullName")}
                  />
                  {errors.fullName && (
                    <p
                      id="fullName-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* 2. Mobile Number – Required */}
                <div>
                  <label
                    htmlFor="mobileNumber"
                    className="block text-sm font-medium text-[#1B1A18]"
                  >
                    Mobile Number{" "}
                    <span className="text-[#B42318]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    id="mobileNumber"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    aria-required="true"
                    aria-invalid={Boolean(errors.mobileNumber)}
                    aria-describedby={
                      errors.mobileNumber
                        ? "mobileNumber-error"
                        : "mobileNumber-hint"
                    }
                    placeholder="e.g., +91 98765 43210"
                    className={`mt-1.5 ${getFieldClass(Boolean(errors.mobileNumber))}`}
                    {...register("mobileNumber")}
                  />
                  {errors.mobileNumber ? (
                    <p
                      id="mobileNumber-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.mobileNumber.message}
                    </p>
                  ) : (
                    <p
                      id="mobileNumber-hint"
                      className="mt-1 text-xs text-[#706A62]"
                    >
                      10-digit mobile number or international format with +
                    </p>
                  )}
                </div>

                {/* 3. Email Address – Optional */}
                <div>
                  <label
                    htmlFor="email"
                    className="flex items-center justify-between text-sm font-medium text-[#1B1A18]"
                  >
                    <span>Email Address</span>
                    <span className="text-xs font-normal text-[#706A62]">
                      Optional
                    </span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    placeholder="you@example.com"
                    className={`mt-1.5 ${getFieldClass(Boolean(errors.email))}`}
                    {...register("email")}
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* 4. Property Type – Dropdown */}
                <div>
                  <label
                    htmlFor="propertyType"
                    className="block text-sm font-medium text-[#1B1A18]"
                  >
                    Property Type
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="propertyType"
                      aria-invalid={Boolean(errors.propertyType)}
                      className={`${getFieldClass(Boolean(errors.propertyType))} appearance-none pr-10`}
                      {...register("propertyType")}
                    >
                      <option value="">Select property type</option>
                      {PROPERTY_TYPES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#706A62]"
                      aria-hidden="true"
                    />
                  </div>
                  {errors.propertyType && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.propertyType.message}
                    </p>
                  )}
                </div>

                {/* 5. Preferred Location – Text Input */}
                <div>
                  <label
                    htmlFor="preferredLocation"
                    className="block text-sm font-medium text-[#1B1A18]"
                  >
                    Preferred Location
                  </label>
                  <input
                    id="preferredLocation"
                    type="text"
                    aria-invalid={Boolean(errors.preferredLocation)}
                    aria-describedby={
                      errors.preferredLocation
                        ? "preferredLocation-error"
                        : undefined
                    }
                    placeholder="Preferred locality, corridor, or city"
                    className={`mt-1.5 ${getFieldClass(Boolean(errors.preferredLocation))}`}
                    {...register("preferredLocation")}
                  />
                  {errors.preferredLocation && (
                    <p
                      id="preferredLocation-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.preferredLocation.message}
                    </p>
                  )}
                </div>

                {/* 6. Budget Range – Dropdown */}
                <div>
                  <label
                    htmlFor="budgetRange"
                    className="block text-sm font-medium text-[#1B1A18]"
                  >
                    Budget Range
                  </label>
                  <div className="relative mt-1.5">
                    <select
                      id="budgetRange"
                      aria-invalid={Boolean(errors.budgetRange)}
                      className={`${getFieldClass(Boolean(errors.budgetRange))} appearance-none pr-10`}
                      {...register("budgetRange")}
                    >
                      <option value="">Select budget range</option>
                      {BUDGET_RANGES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#706A62]"
                      aria-hidden="true"
                    />
                  </div>
                  {errors.budgetRange && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.budgetRange.message}
                    </p>
                  )}
                </div>

                {/* 7. Enquiry Type – Dropdown */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="enquiryType"
                    className="block text-sm font-medium text-[#1B1A18]"
                  >
                    Enquiry Type
                  </label>
                  <div className="relative mt-1.5 md:max-w-[calc(50%-0.75rem)]">
                    <select
                      id="enquiryType"
                      aria-invalid={Boolean(errors.enquiryType)}
                      className={`${getFieldClass(Boolean(errors.enquiryType))} appearance-none pr-10`}
                      {...register("enquiryType")}
                    >
                      <option value="">Select enquiry purpose</option>
                      {ENQUIRY_TYPES.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#706A62]"
                      aria-hidden="true"
                    />
                  </div>
                  {errors.enquiryType && (
                    <p
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.enquiryType.message}
                    </p>
                  )}
                </div>

                {/* 8. Additional Message – Textarea */}
                <div className="md:col-span-2">
                  <label
                    htmlFor="additionalMessage"
                    className="block text-sm font-medium text-[#1B1A18]"
                  >
                    Additional Message
                  </label>
                  <textarea
                    id="additionalMessage"
                    rows={4}
                    aria-invalid={Boolean(errors.additionalMessage)}
                    aria-describedby={
                      errors.additionalMessage
                        ? "additionalMessage-error"
                        : undefined
                    }
                    placeholder="Share any specific preferences, preferred timeline, or questions for Lavanya..."
                    className={`mt-1.5 resize-y ${getFieldClass(Boolean(errors.additionalMessage))}`}
                    {...register("additionalMessage")}
                  />
                  {errors.additionalMessage && (
                    <p
                      id="additionalMessage-error"
                      role="alert"
                      className="mt-1.5 text-xs font-medium text-[#B42318]"
                    >
                      {errors.additionalMessage.message}
                    </p>
                  )}
                </div>

                {/* 9. Privacy Consent – Required Checkbox */}
                <div className="md:col-span-2 pt-1">
                  <div className="rounded-sm border border-[#EFE9DD] bg-[#FAF8F4] p-4">
                    <label
                      htmlFor="privacyConsent"
                      className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#4E4A44]"
                    >
                      <input
                        id="privacyConsent"
                        type="checkbox"
                        aria-required="true"
                        aria-invalid={Boolean(errors.privacyConsent)}
                        aria-describedby={
                          errors.privacyConsent
                            ? "privacyConsent-error"
                            : undefined
                        }
                        className="mt-1 h-4 w-4 shrink-0 rounded-sm border-[#C4BBA9] text-[#1E354D] accent-[#1E354D] focus:ring-2 focus:ring-[#1E354D]/30"
                        {...register("privacyConsent")}
                      />
                      <span>
                        I consent to NexHouz and property consultant Lavanya
                        using the contact details and preferences submitted
                        above to follow up regarding my property enquiry.{" "}
                        <span className="text-[#B42318]" aria-hidden="true">
                          *
                        </span>
                      </span>
                    </label>
                    {errors.privacyConsent && (
                      <p
                        id="privacyConsent-error"
                        role="alert"
                        className="mt-2 pl-7 text-xs font-medium text-[#B42318]"
                      >
                        {errors.privacyConsent.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#1E354D] px-8 py-3 text-sm font-medium tracking-wide text-white transition-colors hover:bg-[#16283B] disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E354D]/40 sm:w-auto sm:text-base"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2
                        className="h-4 w-4 animate-spin"
                        aria-hidden="true"
                      />
                      <span>Submitting Enquiry...</span>
                    </>
                  ) : (
                    <span>Submit Enquiry</span>
                  )}
                </button>

                <p className="text-xs text-[#706A62]">
                  Prefer instant messaging?{" "}
                  <WhatsAppButton
                    label="Connect on WhatsApp"
                    variant="link"
                    size="sm"
                    className="inline-flex text-xs"
                  />
                </p>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
