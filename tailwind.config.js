/** @type {import('tailwindcss').Config} */

import daisyui from "daisyui";

export default {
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
                Poppins: ["Poppins", "sans-serif"],
                Roboto: ["Roboto", "sans-serif"],
                sans: ["Poppins", "sans-serif"], // Default font
                display: ["Poppins", "sans-serif"],
                body: ["Roboto", "sans-serif"],
            },
            colors: {
                "Az-50": "#F4F9F8",
                "Az-100": "#d9eeea",
                "Az-200": "#b2ddd6",
                "Az-300": "#84c4bb",
                "Az-400": "#5aa79f",
                "Az-500": "#408c86",
                "Az-600": "#31706b",
                "Az-700": "#2b5a58",
                "Az-800": "#264948",
                "Az-900": "#233e3d",
                "Az-920": "#172B2B",
                "Az-950": "#0b1919",
                "Az-abu": "#71717A",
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
};
