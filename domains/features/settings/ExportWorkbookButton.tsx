"use client";

import {
  CANCELED_KEY,
  COMPLETED_KEY,
  exportVisitsWorkbook,
  readStoredRows,
} from "@/lib/export-workbook";
import { Download, FileSpreadsheet } from "lucide-react";
import { useSyncExternalStore } from "react";

const EMPTY_SNAPSHOT = JSON.stringify({ completed: 0, canceled: 0 });

function subscribeToStorage(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getCountsSnapshot(): string {
  if (typeof window === "undefined") return EMPTY_SNAPSHOT;
  return JSON.stringify({
    completed: readStoredRows(COMPLETED_KEY).length,
    canceled: readStoredRows(CANCELED_KEY).length,
  });
}

function getServerSnapshot(): string {
  return EMPTY_SNAPSHOT;
}

export function ExportWorkbookButton() {
  const snapshot = useSyncExternalStore(
    subscribeToStorage,
    getCountsSnapshot,
    getServerSnapshot
  );

  const counts: { completed: number; canceled: number } = JSON.parse(snapshot);
  const totalRecords = counts.completed + counts.canceled;

  return (
    <section className="rounded-2xl border border-neutral-800/90 bg-surface-1 p-4 shadow-lg backdrop-blur-sm sm:p-5 space-y-4">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-800 text-neutral-200">
          <FileSpreadsheet className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-sm font-medium text-white">Export Workbook</h2>
          <p className="text-[11px] text-neutral-400 tabular-nums">
            {counts.completed} completed · {counts.canceled} canceled
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={() => exportVisitsWorkbook()}
        disabled={totalRecords === 0}
        className="group flex w-full items-center justify-between rounded-xl border border-emerald-500/25 bg-emerald-500/10 px-4 py-3 text-left transition hover:border-emerald-500/40 hover:bg-emerald-500/15 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
      >
        <div>
          <p className="text-sm font-medium text-emerald-300">
            Download Excel (.xlsx)
          </p>
          <p className="text-xs text-neutral-400 tabular-nums">
            2 sheets · {totalRecords} total {totalRecords === 1 ? "record" : "records"}
          </p>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-500/20 text-emerald-300 transition group-hover:bg-emerald-500/30">
          <Download className="h-4 w-4" />
        </div>
      </button>
    </section>
  );
}