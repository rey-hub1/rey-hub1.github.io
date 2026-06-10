/** @type {import('tailwindcss').Config} */

import daisyui from "daisyui";

export default {
    darkMode: "class",
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        screens: {
            sm: "610px",
            md: "738px",
            lg: "980px",
            xl: "1200px",
            "2xl": "1536px",
            "3xl": "1800px",
            "4xl": "2000px",
        },
        extend: {
            fontFamily: {
                display: ["Silkscreen", "cursive", "sans-serif"],
                sans: ["Space Grotesk", "sans-serif"],
                body: ["Space Grotesk", "sans-serif"],
            },
            colors: {
                bg: "hsl(var(--bg) / <alpha-value>)",
                surface: "hsl(var(--surface) / <alpha-value>)",
                ink: "hsl(var(--ink) / <alpha-value>)",
                muted: "hsl(var(--muted) / <alpha-value>)",
                line: "hsl(var(--line) / <alpha-value>)",
                accent: "hsl(var(--accent) / <alpha-value>)",
                "accent-soft": "hsl(var(--accent-soft) / <alpha-value>)",
            },
            screens: {
                "h-md": { raw: "(min-height: 600px)" },
            },
            spacing: {
                "px-sm": "4vw",
                "px-md": "6vw",
                "px-lg": "8vw",
                "px-xl": "10vw",
                "px-2xl": "12vw",
            },
        },
    },
    plugins: [daisyui],
    daisyui: {
        themes: false,
    },
};
