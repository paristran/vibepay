import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(
  amount: number,
  currency: string = "AUD"
): string {
  const localeMap: Record<string, string> = {
    AUD: "en-AU",
    IDR: "id-ID",
    VND: "vi-VN",
    PHP: "fil-PH",
  };

  return new Intl.NumberFormat(localeMap[currency] || "en-AU", {
    style: "currency",
    currency,
    minimumFractionDigits: currency === "IDR" || currency === "VND" ? 0 : 2,
    maximumFractionDigits: currency === "IDR" || currency === "VND" ? 0 : 2,
  }).format(amount);
}

export function getCurrencySymbol(currency: string = "AUD"): string {
  const symbols: Record<string, string> = {
    AUD: "$",
    IDR: "Rp",
    VND: "₫",
    PHP: "₱",
  };
  return symbols[currency] || "$";
}

export function animateCounter(
  target: number,
  duration: number = 1500
): { value: number; frame: number } {
  const startTime = performance.now();
  let currentValue = 0;
  let frame = 0;

  const step = (timestamp: number) => {
    const elapsed = timestamp - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    currentValue = target * eased;
    frame = requestAnimationFrame(() => step(performance.now()));
  };

  frame = requestAnimationFrame(step);
  return { value: currentValue, frame };
}

export function getRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "just now";
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  return date.toLocaleDateString("en-AU", { month: "short", day: "numeric" });
}

export function generateId(): string {
  return Math.random().toString(36).substring(2, 11);
}

export function calculateSplit(
  items: { name: string; price: number; assignedTo: string[] }[],
  taxPercent: number = 10,
  tipPercent: number = 0,
  participants: string[]
): Record<string, { items: string[]; subtotal: number; tax: number; tip: number; total: number }> {
  const result: Record<string, { items: string[]; subtotal: number; tax: number; tip: number; total: number }> = {};

  for (const participant of participants) {
    result[participant] = { items: [], subtotal: 0, tax: 0, tip: 0, total: 0 };
  }

  for (const item of items) {
    const sharePerPerson = item.price / item.assignedTo.length;
    for (const person of item.assignedTo) {
      if (result[person]) {
        result[person].items.push(item.name);
        result[person].subtotal += sharePerPerson;
      }
    }
  }

  const totalSubtotal = Object.values(result).reduce((sum, p) => sum + p.subtotal, 0);

  for (const person of Object.keys(result)) {
    const proportion = result[person].subtotal / (totalSubtotal || 1);
    result[person].tax = result[person].subtotal * (taxPercent / 100);
    result[person].tip = result[person].subtotal * (tipPercent / 100);
    result[person].total = result[person].subtotal + result[person].tax + result[person].tip;
  }

  return result;
}

export type Currency = "AUD" | "IDR" | "VND" | "PHP";

export const currencyRates: Record<Currency, number> = {
  AUD: 1,
  IDR: 10300,
  VND: 16500,
  PHP: 37,
};
