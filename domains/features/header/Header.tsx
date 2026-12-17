'use client';

import { ArrowLeft, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
    const pathname = usePathname();

    if (pathname === "/settings" || pathname === "/add") {
        return (
            <header className="flex items-center justify-between">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-neutral-surface-1 px-3 py-2 text-xs font-medium text-else transition hover:border-border hover:text-white active:scale-[0.99]"
                >
                    <ArrowLeft className="h-4 w-4" />
                    Dashboard
                </Link>

                <span className="text-xs font-medium uppercase tracking-wider text-neutral-500">
                    {pathname === "/settings" ? "Config & Data" : "Add Appointment"}
                </span>
            </header>
        );
    }

    if (pathname === "/") {
        return (
            <div className="w-full flex justify-end space-x-4 items-center h-16">
                <Link
                    href="/settings"
                    className="size-10 centered hover:bg-surface-1 rounded-xl cursor-pointer border border-transparent hover:border-border"
                >
                    <Settings />
                </Link>

                <Link
                    href="/add"
                    className="normal-space centered hover:bg-surface-1 rounded-xl cursor-pointer border border-transparent hover:border-border"
                >
                    + Add
                </Link>
            </div>
        );
    }

    return null;
}