
"use client";

import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {

    const [theme, setTheme] = useState(null);

    // Get saved theme when component mounts
    useEffect(() => {

        const savedTheme = localStorage.getItem("theme");

        const initialTheme = savedTheme || "light";

        setTheme(initialTheme);

        document.documentElement.classList.toggle(
            "dark",
            initialTheme === "dark"
        );

    }, []);

    // Update HTML class and localStorage whenever theme changes
    useEffect(() => {

        if (!theme) return;

        document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
        );

        localStorage.setItem("theme", theme);

    }, [theme]);

    const toggleTheme = () => {

        setTheme(prevTheme =>
            prevTheme === "light" ? "dark" : "light"
        );

    };

    return (
        <ThemeContext value={{ theme, setTheme, toggleTheme }}>
            {children}
        </ThemeContext>
    );

}

// Custom hook for accessing theme context
export function useTheme() {

    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error("useTheme must be used inside ThemeProvider");
    }

    return context;

}
