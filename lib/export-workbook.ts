import * as XLSX from "xlsx";

export const COMPLETED_KEY = "completed";
export const CANCELED_KEY = "canceled";
export const RATES_KEY = "rates";

export const COMPLETED_HEADERS = [
  "Reference",
  "Visit ID",
  "Provider Start Time (Timezone)",
  "Patient Visit Start Time (Timezone)",
  "Type",
  "Duration",
  "Short reason for request",
  "Description of illness",
  "Created",
  "Completed",
  "Access Code",
  "Facility Name",
  "Customer Name",
  "Facility Number",
  "Employee Name",
];

export const CANCELED_HEADERS = [
  "Reference",
  "Visit ID",
  "Provider Start Time (Timezone)",
  "Patient Visit Start Time (Timezone)",
  "Type",
  "Duration",
  "Short reason for request",
  "Description of illness",
  "Created",
  "Canceled",
  "Canceled By",
  "Canceled Visit Reason",
  "Access Code",
  "Facility Name",
  "Customer Name",
  "Facility Number",
  "Employee Name",
];

export function readStoredRows(key: string): string[][] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function exportVisitsWorkbook(filename = "visits-report.xlsx"): boolean {
  const completedRows = readStoredRows(COMPLETED_KEY);
  const canceledRows = readStoredRows(CANCELED_KEY);

  if (completedRows.length === 0 && canceledRows.length === 0) {
    return false;
  }

  const workbook = XLSX.utils.book_new();

  const completedSheet = XLSX.utils.aoa_to_sheet([
    COMPLETED_HEADERS,
    ...completedRows,
  ]);
  const canceledSheet = XLSX.utils.aoa_to_sheet([
    CANCELED_HEADERS,
    ...canceledRows,
  ]);

  XLSX.utils.book_append_sheet(workbook, completedSheet, "Completed");
  XLSX.utils.book_append_sheet(workbook, canceledSheet, "Canceled");

  XLSX.writeFile(workbook, filename);
  return true;
}