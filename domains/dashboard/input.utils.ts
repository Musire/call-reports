
import type { ReportData } from "@/domains/dashboard/report.types";

export function isCompletedOrCanceled(
  text: string
): "completed" | "canceled" | null {
  const lines = text.split(/\r?\n/).map((line) => line.trim().toLowerCase());

  if (lines.includes("canceled")) return "canceled";
  if (lines.includes("completed")) return "completed";

  return null;
}

export function getRowValues(text: string): string[] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((_, index) => index > 0 && index % 2 === 1);
}

export function toReportData(text: string): ReportData {
  const status = isCompletedOrCanceled(text);

  if (!status) {
    throw new Error("Visit text must be either Completed or Canceled.");
  }

  const values = getRowValues(text);

  const appointmentStart = values[8] ?? "";
  const appointmentEnd = values[9] ?? "";

  const dateMatch = appointmentStart.match(
    /^([A-Za-z]{3})\s+(\d{1,2}),\s+(\d{4})/
  );

  const date = dateMatch
    ? `${String(
        new Date(`${dateMatch[1]} 1, ${dateMatch[3]}`).getMonth() + 1
      ).padStart(2, "0")}/${dateMatch[2].padStart(2, "0")}/${dateMatch[3]}`
    : "";

  const start = (values[2] ?? "")
    .replace(/\s+[A-Z]{2,4}$/, "")
    .toUpperCase();

  const end = appointmentEnd
    .replace(/^[A-Za-z]{3}\s+\d{1,2},\s+\d{4}\s+/, "")
    .replace(/\s+[A-Z]{2,4}$/, "")
    .toUpperCase();

  const mins = Number(
    (values[5] ?? "").match(/\d+(?:\.\d+)?/)?.[0] ?? 0
  );

  return { date, start, end, mins };
}
