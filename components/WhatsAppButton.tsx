import { MessageCircle } from "lucide-react";
import type { ReactNode } from "react";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export interface WhatsAppButtonProps {
  label?: string;
  customMessage?: string;
  variant?: "solid" | "outline" | "subtle" | "link";
  size?: "sm" | "md" | "lg";
  className?: string;
  iconOnly?: boolean;
  children?: ReactNode;
}

const variantClasses: Record<NonNullable<WhatsAppButtonProps["variant"]>, string> = {
  solid:
    "bg-[#16533D] text-white border border-[#16533D] hover:bg-[#114230] hover:border-[#114230] focus-visible:ring-[#16533D]/40",
  outline:
    "bg-white text-[#16533D] border border-[#16533D]/35 hover:border-[#16533D] hover:bg-[#F3F8F5] focus-visible:ring-[#16533D]/30",
  subtle:
    "bg-[#F3EFE6] text-[#1B1A18] border border-[#DFD7C8] hover:border-[#16533D]/50 hover:text-[#16533D] focus-visible:ring-[#9E7B42]/30",
  link:
    "gap-1.5 text-[#16533D] hover:text-[#114230] underline underline-offset-4 decoration-[#16533D]/40 hover:decoration-[#16533D] px-0 py-1",
};

const sizeClasses: Record<NonNullable<WhatsAppButtonProps["size"]>, string> = {
  sm: "min-h-[40px] px-3.5 py-2 text-xs sm:text-sm gap-1.5",
  md: "min-h-[44px] px-5 py-2.5 text-sm gap-2",
  lg: "min-h-[48px] px-6 py-3 text-sm sm:text-base gap-2.5",
};

export function WhatsAppButton({
  label = "Connect on WhatsApp",
  customMessage,
  variant = "outline",
  size = "md",
  className = "",
  iconOnly = false,
  children,
}: WhatsAppButtonProps) {
  const href = buildWhatsAppUrl(customMessage);
  const resolvedSizeClass = variant === "link" ? "" : sizeClasses[size];

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`inline-flex items-center justify-center rounded-sm font-medium tracking-wide transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ${resolvedSizeClass} ${variantClasses[variant]} ${className}`}
    >
      <MessageCircle
        className={size === "sm" ? "h-4 w-4 shrink-0" : "h-4 w-4 sm:h-[18px] sm:w-[18px] shrink-0"}
        aria-hidden="true"
      />
      {!iconOnly && <span>{children ?? label}</span>}
    </a>
  );
}
