
"use client";

import { getRowValues, isCompletedOrCanceled, toReportData } from "@/domains/dashboard/input.utils";
import { ReportData } from "@/domains/dashboard/report.types";
import { View } from "@/domains/features/navbar/components/navbar.types";
import {
  createContext,
  Dispatch,
  SetStateAction,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const SECONDARY_KEY = "secondary";
export const RATES_KEY = "rates";

const DEFAULT_MIN_RATE = 0.75;
const DEFAULT_USD_MXN_RATE = 18.5;

type RatesConfig = {
  minRate: number;
  usdMxnRate: number;
};

type ReportContextType = {
  data: ReportData[];
  loading: boolean;
  minRate: number;
  usdMxnRate: number;
  view: View;
  setView: Dispatch<SetStateAction<View>>;
  addAppointment: (text: string) => boolean;
};

const ReportContext = createContext<ReportContextType | undefined>(undefined);

type ReportProviderProps = {
  children: ReactNode;
};

const parseTimeToMinutes = (timeStr?: string): number => {
  if (!timeStr) return 0;

  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM|A|P)?$/i);
  if (!match) return 0;

  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = match[3]?.toUpperCase();

  if (period?.startsWith("P") && hours < 12) hours += 12;
  if (period?.startsWith("A") && hours === 12) hours = 0;

  return hours * 60 + minutes;
};

export const parseDateMs = (dateStr: string): number => {
  const [month, day, year] = dateStr.split("/").map(Number);
  return new Date(year, month - 1, day).getTime();
};

export function ReportProvider({ children }: ReportProviderProps) {
  const [secondary, setSecondary] = useState<ReportData[]>([]);
  const [rates, setRates] = useState<RatesConfig>({
    minRate: DEFAULT_MIN_RATE,
    usdMxnRate: DEFAULT_USD_MXN_RATE,
  });
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState<View>("TODAY");

  const getSecondary = useCallback((): ReportData[] => {
    try {
      const cached = localStorage.getItem(SECONDARY_KEY);
      if (!cached) return [];

      const parsed = JSON.parse(cached);

      if (!Array.isArray(parsed)) {
        throw new Error("Invalid secondary cache format");
      }

      return parsed;
    } catch (error) {
      console.error("Failed to read secondary cache:", error);
      localStorage.removeItem(SECONDARY_KEY);
      return [];
    }
  }, []);

  const getRates = useCallback((): RatesConfig => {
    try {
      const cached = localStorage.getItem(RATES_KEY);

      if (!cached) {
        return {
          minRate: DEFAULT_MIN_RATE,
          usdMxnRate: DEFAULT_USD_MXN_RATE,
        };
      }

      const parsed = JSON.parse(cached);

      return {
        minRate:
          typeof parsed?.minRate === "number" && !Number.isNaN(parsed.minRate)
            ? parsed.minRate
            : DEFAULT_MIN_RATE,
        usdMxnRate:
          typeof parsed?.usdMxnRate === "number" &&
          !Number.isNaN(parsed.usdMxnRate)
            ? parsed.usdMxnRate
            : DEFAULT_USD_MXN_RATE,
      };
    } catch (error) {
      console.error("Failed to read rates cache:", error);

      return {
        minRate: DEFAULT_MIN_RATE,
        usdMxnRate: DEFAULT_USD_MXN_RATE,
      };
    }
  }, []);

  useEffect(() => {
    setSecondary(getSecondary());
    setRates(getRates());
    setLoading(false);
  }, [getSecondary, getRates]);

  const addAppointment = useCallback((text: string): boolean => {
    try {
      const status = isCompletedOrCanceled(text);
      if (!status) return false;

      const rowValues = getRowValues(text);
      const reportItem = toReportData(text);

      // 1. Save full row to "completed" or "canceled" in localStorage
      const bucketKey = status === "completed" ? "completed" : "canceled";
      const existingRows: string[][] = JSON.parse(
        localStorage.getItem(bucketKey) || "[]"
      );
      localStorage.setItem(bucketKey, JSON.stringify([...existingRows, rowValues]));

      // 2. Append ReportData to "secondary" in localStorage + state
      setSecondary((prev) => {
        const next = [...prev, reportItem];
        localStorage.setItem(SECONDARY_KEY, JSON.stringify(next));
        return next;
      });

      return true;
    } catch (error) {
      console.error("Failed to add appointment:", error);
      return false;
    }
  }, []);

  const data = useMemo(() => {
    return [...secondary].sort((a, b) => {
      const dateDiff = parseDateMs(a.date) - parseDateMs(b.date);

      if (dateDiff !== 0) return dateDiff;

      return parseTimeToMinutes(a.start) - parseTimeToMinutes(b.start);
    });
  }, [secondary]);

  const value = useMemo(
    () => ({
      data,
      loading,
      minRate: rates.minRate,
      usdMxnRate: rates.usdMxnRate,
      view,
      setView,
      addAppointment,
    }),
    [data, loading, rates.minRate, rates.usdMxnRate, view, addAppointment]
  );

  return (
    <ReportContext.Provider value={value}>
      {children}
    </ReportContext.Provider>
  );
}

export function useReport(): ReportContextType {
  const context = useContext(ReportContext);

  if (!context) {
    throw new Error("useReport must be used within a ReportProvider");
  }

  return context;
}
