import { ExportWorkbookButton } from "@/domains/features/settings/ExportWorkbookButton";
import { RatesForm } from "@/domains/features/settings/RatesForm";

export default function SettingsPage() {
  return (
    <div className="flex flex-1 p-6 bg-background text-main">
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-white">
            Rates & Excel Export
          </h1>
          <p className="text-xs text-neutral-400">
            Update pay calculation rates and export stored visit sheets.
          </p>
        </div>
        <RatesForm />
        <ExportWorkbookButton />
      </div>
    </div>
  );
}