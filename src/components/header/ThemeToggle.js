"use client";

import { useTheme } from "@/context/ThemeContext";
import { MdDarkMode, MdOutlineLightMode } from "react-icons/md";

export default function ThemeToggle() {

    const { theme, toggleTheme } = useTheme();

    return (

        <button
            onClick={toggleTheme}
            disabled={!theme}
            className={`rounded-full px-3 py-3 cursor-pointer bg-neutral-800 text-neutral-200 dark:bg-neutral-200 dark:text-neutral-800`}
        >
            {theme === "dark" ? <MdOutlineLightMode/> : <MdDarkMode />}
        </button>

    );

}
