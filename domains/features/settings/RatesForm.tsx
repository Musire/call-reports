"use client";

import { RATES_KEY } from "@/lib/export-workbook";
import { Check, DollarSign, SlidersHorizontal } from "lucide-react";
import { useState, useSyncExternalStore } from "react";

const EMPTY_RATES_SNAPSHOT = JSON.stringify({ minRate: "", usdMxnRate: "" });

function subscribeToRates(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getRatesSnapshot(): string {
  if (typeof window === "undefined") return EMPTY_RATES_SNAPSHOT;
  try {
    const raw = localStorage.getItem(RATES_KEY);
    if (!raw) return EMPTY_RATES_SNAPSHOT;
    const parsed = JSON.parse(raw);
    return JSON.stringify({
      minRate: parsed?.minRate != null ? String(parsed.minRate) : "",
      usdMxnRate: parsed?.usdMxnRate != null ? String(parsed.usdMxnRate) : "",
    });
  } catch (error) {
    console.error("Failed to load rates:", error);
    return EMPTY_RATES_SNAPSHOT;
  }
}

function getServerRatesSnapshot(): string {
  return EMPTY_RATES_SNAPSHOT;
}

export function RatesForm() {
  const snapshot = useSyncExternalStore(
    subscribeToRates,
    getRatesSnapshot,
    getServerRatesSnapshot
  );

  const initialRates: { minRate: string; usdMxnRate: string } =
    JSON.parse(snapshot);

  const [minRate, setMinRate] = useState(initialRates.minRate);
  const [usdMxnRate, setUsdMxnRate] = useState(initialRates.usdMxnRate);
  const [saved, setSaved] = useState(false);

  function handleRatesAction(formData: FormData) {
    const parsedMin = parseFloat(String(formData.get("minRate") ?? ""));
    const parsedFx = parseFloat(String(formData.get("usdMxnRate") ?? ""));

    if (Number.isNaN(parsedMin) || Number.isNaN(parsedFx)) return;

    localStorage.setItem(
      RATES_KEY,
      JSON.stringify({ minRate: parsedMin, usdMxnRate: parsedFx })
    );

    setMinRate(String(parsedMin));
    setUsdMxnRate(String(parsedFx));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <section className="rounded-2xl border border-neutral-800/90 bg-surface-1 p-4 shadow-lg backdrop-blur-sm sm:p-5">
      <div className="mb-4 flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-800 text-neutral-200">
          <SlidersHorizontal className="h-4 w-4" />
        </div>
        <div>
          <h2 className="text-sm font-medium text-white">Pay Rates</h2>
          <p className="text-[11px] text-neutral-400">
            Saved locally for dashboard earnings
          </p>
        </div>
      </div>

      <form action={handleRatesAction} className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-neutral-300">Rate</span>
          <div className="relative flex items-center">
            <DollarSign className="pointer-events-none absolute left-3 h-4 w-4 text-neutral-500" />
            <input
              name="minRate"
              type="number"
              step="0.01"
              min="0"
              inputMode="decimal"
              placeholder="0.75"
              value={minRate}
              onChange={(e) => setMinRate(e.target.value)}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 py-2.5 pl-9 pr-14 text-sm font-medium text-white tabular-nums outline-none transition focus:border-neutral-600 focus:ring-2 focus:ring-neutral-700/40"
              required
            />
            <span className="pointer-events-none absolute right-3 text-xs text-neutral-400">
              / min
            </span>
          </div>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-neutral-300">
            USD - MXN
          </span>
          <div className="relative flex items-center">
            <input
              name="usdMxnRate"
              type="number"
              step="0.01"
              min="0"
              inputMode="decimal"
              placeholder="18.50"
              value={usdMxnRate}
              onChange={(e) => setUsdMxnRate(e.target.value)}
              className="w-full rounded-xl border border-neutral-800 bg-neutral-950 py-2.5 pl-4 pr-14 text-sm font-medium text-white tabular-nums outline-none transition focus:border-neutral-600 focus:ring-2 focus:ring-neutral-700/40"
              required
            />
          </div>
        </label>

        <button
          type="submit"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200 active:scale-[0.99]"
        >
          {saved ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" />
              Saved to Storage
            </>
          ) : (
            "Save Rates"
          )}
        </button>
      </form>
    </section>
  );
}