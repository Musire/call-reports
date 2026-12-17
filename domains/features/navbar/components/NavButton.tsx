'use client'

import { useReport } from "@/context/ReportContext";
import clsx from "clsx";
import { View } from "./navbar.types";

type NavProps = {
  value: View;
}

const sharedStyle = "px-4 py-2 border-transparent border rounded-md font-medium cursor-pointer transition-colors";
const activeStyle = "bg-main text-background ";
const inactiveStyle = "text-else   hover:border-gray-200 ";


const NavButton = ({ value }: NavProps) => {
    const {view, setView} = useReport()
    const isActive = view === value

    const handleClick = () => {
        console.log("Before:", view);
        setView(value);
    };
    
    return ( 
            <button 
                type="button" 
                className={clsx(
                    sharedStyle,
                    isActive ? activeStyle : inactiveStyle
                )}
                onClick={handleClick}
            >
                {value}
            </button>

     );
}

export default NavButton