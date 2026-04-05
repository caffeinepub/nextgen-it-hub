import { format, formatDistanceToNow } from "date-fns";

export function nsToDate(ns: bigint): Date {
  return new Date(Number(ns / 1_000_000n));
}

export function formatDateIndia(date: Date): string {
  return format(date, "dd/MM/yyyy");
}

export function formatDeadlineRelative(ns: bigint): string {
  const date = nsToDate(ns);
  const now = new Date();
  if (date < now) return "Expired";
  return `${formatDateIndia(date)} (${formatDistanceToNow(date, { addSuffix: true })})`;
}

export function formatRupees(amount: bigint): string {
  const num = Number(amount);
  if (num >= 100000) {
    const lakhs = num / 100000;
    return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(1)}L`;
  }
  return `₹${num.toLocaleString("en-IN")}`;
}

export function formatSalary(salary: bigint): string {
  const num = Number(salary);
  if (num >= 100000) {
    const lakhs = num / 100000;
    return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(1)} LPA`;
  }
  return `₹${num.toLocaleString("en-IN")}/month`;
}
