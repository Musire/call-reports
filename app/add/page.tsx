
"use client";

import { useReport } from "@/context/ReportContext";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";

type ButtonStatus = "idle" | "success" | "error";

export default function AddAppointment() {
  const { addAppointment } = useReport();
  const router = useRouter();

  const [textInput, setTextInput] = useState("");
  const [status, setStatus] = useState<ButtonStatus>("idle");
  const [isPending, startTransition] = useTransition();

  const handleSave = () => {
    if (!textInput.trim() || isPending) return;

    setStatus("idle");

    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 250));

      const success = addAppointment(textInput);

      if (success) {
        setTextInput("");
        setStatus("success");

        router.push("/");
      } else {
        setStatus("error");
      }
    });
  };

  const buttonColorClass =
    status === "error"
      ? "bg-error/20 border border-error hover:bg-error/30 text-error"
      : status === "success"
      ? "bg-success/20 border border-success"
      : "bg-main hover:bg-darken-2/main text-background";

  return (
    <div className="flex-1 flex pt-6">
      <div className="stacked flex-1">
        <textarea
          name="appointmentText"
          id="appointmentText"
          className="border border-border rounded-lg min-h-96 flex-1 p-4"
          value={textInput}
          onChange={(e) => {
            setTextInput(e.target.value);

            if (status === "error") {
              setStatus("idle");
            }
          }}
        />

        <button
          type="button"
          disabled={isPending}
          className={`text-xl cursor-pointer w-full rounded-lg normal-space h-16 flex items-center justify-center gap-2 transition-colors disabled:opacity-70 ${buttonColorClass}`}
          onClick={handleSave}
        >
          {isPending ? (
            <span className="size-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
          ) : status === "error" ? (
            <span>Retry</span>
          ) : status === "success" ? (
            <span>✓ Added</span>
          ) : (
            <span>+ Appointment</span>
          )}
        </button>
      </div>
    </div>
  );
}
