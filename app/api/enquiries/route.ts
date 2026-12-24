import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import {
  buildIntegrationPayloads,
  type EnquirySubmissionResult,
  type GoogleSheetsEnquiryRow,
} from "@/lib/enquiry-service";
import { enquirySchema } from "@/lib/validation";

interface AppsScriptResponse {
  status?: string;
  result?: string;
  ok?: boolean;
  message?: string;
  error?: string;
}

async function sendToGoogleSheets(
  webhookUrl: string,
  row: GoogleSheetsEnquiryRow
): Promise<{ ok: boolean; errorMessage?: string }> {
  const response = await fetch(webhookUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(row),
    redirect: "follow",
    signal: AbortSignal.timeout(15000),
  });

  const text = await response.text();
  let parsedJson: AppsScriptResponse | null = null;
  try {
    parsedJson = JSON.parse(text) as AppsScriptResponse;
  } catch {
    parsedJson = null;
  }

  if (!response.ok) {
    return {
      ok: false,
      errorMessage:
        parsedJson?.message ||
        parsedJson?.error ||
        `Google Sheets endpoint returned status ${response.status}.`,
    };
  }

  if (
    parsedJson &&
    (parsedJson.ok === false ||
      parsedJson.status === "error" ||
      parsedJson.result === "error")
  ) {
    return {
      ok: false,
      errorMessage:
        parsedJson.message ||
        parsedJson.error ||
        "Google Sheets script reported an error.",
    };
  }

  return { ok: true };
}

export async function POST(request: Request) {
  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    const errorResult: EnquirySubmissionResult = {
      status: "error",
      delivered: false,
      headline: "Invalid Request Format",
      message:
        "The enquiry payload could not be read. Please refresh and try again.",
      integrationStatus: {
        googleSheetsConnected: siteConfig.integrations.googleSheets.enabled,
        wyltoCrmConnected: siteConfig.integrations.wyltoCrm.enabled,
      },
    };
    return NextResponse.json(errorResult, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(rawBody);

  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] ? String(issue.path[0]) : "form";
      if (!fieldErrors[key]) {
        fieldErrors[key] = [];
      }
      fieldErrors[key].push(issue.message);
    }

    const validationResult: EnquirySubmissionResult = {
      status: "validation_error",
      delivered: false,
      headline: "Please Review Your Details",
      message:
        "Some required fields need attention before your enquiry can be submitted.",
      integrationStatus: {
        googleSheetsConnected: siteConfig.integrations.googleSheets.enabled,
        wyltoCrmConnected: siteConfig.integrations.wyltoCrm.enabled,
      },
      fieldErrors,
    };

    return NextResponse.json(validationResult, { status: 422 });
  }

  const timestamp = new Date().toISOString();
  const { googleSheetsRow, wyltoPayload } = buildIntegrationPayloads(
    parsed.data,
    timestamp
  );
  // Reserved for Stage 2 Wylto CRM pipeline integration
  void wyltoPayload;

  const { enabled, webhookUrl } = siteConfig.integrations.googleSheets;

  if (!enabled || !webhookUrl) {
    const previewResponse: EnquirySubmissionResult = {
      status: "preview_validated",
      delivered: false,
      headline: "Details Validated — Preview Stage",
      message:
        "All enquiry fields passed validation, but no Google Sheets webhook URL is currently configured.",
      referenceCode: `PREVIEW-${timestamp.slice(11, 19).replace(/:/g, "")}`,
      integrationStatus: {
        googleSheetsConnected: false,
        wyltoCrmConnected: siteConfig.integrations.wyltoCrm.enabled,
      },
    };
    return NextResponse.json(previewResponse, { status: 200 });
  }

  try {
    const delivery = await sendToGoogleSheets(webhookUrl, googleSheetsRow);

    if (!delivery.ok) {
      const deliveryFailure: EnquirySubmissionResult = {
        status: "error",
        delivered: false,
        headline: "Submission Could Not Be Recorded",
        message:
          "We could not record your enquiry right now. Please try again in a moment or connect directly on WhatsApp.",
        integrationStatus: {
          googleSheetsConnected: true,
          wyltoCrmConnected: siteConfig.integrations.wyltoCrm.enabled,
        },
      };
      console.error("Google Sheets delivery failed:", delivery.errorMessage);
      return NextResponse.json(deliveryFailure, { status: 502 });
    }

    const referenceCode = `NH-${timestamp.slice(11, 19).replace(/:/g, "")}`;
    const successResponse: EnquirySubmissionResult = {
      status: "delivered",
      delivered: true,
      headline: "Enquiry Submitted Successfully",
      message:
        "Thank you for sharing your property preferences. Your enquiry has been recorded for Lavanya at NexHouz, and we will reach out shortly.",
      referenceCode,
      integrationStatus: {
        googleSheetsConnected: true,
        wyltoCrmConnected: siteConfig.integrations.wyltoCrm.enabled,
      },
    };

    return NextResponse.json(successResponse, { status: 200 });
  } catch (error) {
    console.error("Google Sheets request threw an error:", error);
    const networkFailure: EnquirySubmissionResult = {
      status: "error",
      delivered: false,
      headline: "Connection Interrupted",
      message:
        "Unable to reach the enquiry service right now. Please try again or reach out directly via WhatsApp.",
      integrationStatus: {
        googleSheetsConnected: true,
        wyltoCrmConnected: siteConfig.integrations.wyltoCrm.enabled,
      },
    };
    return NextResponse.json(networkFailure, { status: 502 });
  }
}
