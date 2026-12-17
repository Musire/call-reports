'use client';

import { useReport } from "@/context/ReportContext";
import DetailedView from "@/domains/features/dashboard/components/DetailedView";
import MonthlyView from "@/domains/features/dashboard/components/MonthlyView";
import OverView from "@/domains/features/dashboard/components/OverView";
import TodayView from "@/domains/features/dashboard/components/TodayView";

 
export default function Home() {
  
  const { view } = useReport()
  
  switch (view) {
    case 'TODAY':
      return <TodayView />
    case 'MONTHLY':
      return <MonthlyView  />
    case 'OVERVIEW':
      return <OverView />
    case 'DETAILED':
      return <DetailedView  />
    default:
      break;
  }
}
