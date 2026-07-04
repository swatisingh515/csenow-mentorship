// Date helpers matching the original site's formatting.

export function parseDate(d?: string): Date {
  return d ? new Date(d + "T00:00:00") : new Date();
}

export function longDate(d?: string): string {
  return parseDate(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function shortDate(d?: string): string {
  return parseDate(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
  });
}

export function dayMonth(d?: string): { day: number; mon: string } {
  const dt = parseDate(d);
  return { day: dt.getDate(), mon: dt.toLocaleString("en", { month: "short" }) };
}

export function inr(n: number): string {
  return Number(n).toLocaleString("en-IN");
}

export function today(): string {
  return new Date().toISOString().split("T")[0];
}
