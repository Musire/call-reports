'use client';

import { usePathname } from "next/navigation";
import NavButton from "./NavButton";

export default function Navbar() {
    const pathname = usePathname();

    if (pathname !== "/") return null;

    return (
        <div className="h-16 evenly w-full my-auto">
            <NavButton value="TODAY" />
            <NavButton value="MONTHLY" />
            <NavButton value="OVERVIEW" />
            <NavButton value="DETAILED" />
        </div>
    );
}