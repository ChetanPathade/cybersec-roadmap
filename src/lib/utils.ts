import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Certification price for display. Whole dollars, and a leading "~" when the price could not be
 * confirmed on the vendor's own page (vouchers via partners, currency conversions, bundles).
 */
export function certPrice(cert: { costUSD: number; priceApproximate?: boolean }): string {
  const amount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(cert.costUSD);
  return cert.priceApproximate ? `~${amount}` : amount;
}

export function formatTimeEstimate(value: number, unit: "hours" | "weeks"): string {
  if (unit === "hours") {
    if (value === 1) return "1 hour";
    return `${value} hours`;
  }
  if (value === 1) return "1 week";
  return `${value} weeks`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function isStale(lastVerified: string, thresholdMonths: number = 6): boolean {
  const verifiedDate = new Date(lastVerified);
  const now = new Date();
  const diffMs = now.getTime() - verifiedDate.getTime();
  const diffMonths = diffMs / (1000 * 60 * 60 * 24 * 30);
  return diffMonths > thresholdMonths;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getCompletionPercentage(completed: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
}

/** Display labels for exam formats; the raw values are slugs, not prose. */
export function examFormatLabel(format: string): string {
  const labels: Record<string, string> = {
    "hands-on": "Hands-on",
    "theory-based": "Theory",
    mixed: "Mixed",
  };
  return labels[format] ?? format;
}
