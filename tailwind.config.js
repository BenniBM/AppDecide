/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            fontFamily: {
                sans: ["'Inter Variable'", "system-ui", "sans-serif"],
                serif: ["'Source Serif 4 Variable'", "Georgia", "serif"],
            },
            colors: {
                ink: "#1c2b45",
                paper: "#faf9f6",
                rule: { DEFAULT: "#e4e1d9", strong: "#cfcac0" },
                text: { DEFAULT: "#1a1a1a", body: "#3d3d3d", muted: "#5b5b5b", faint: "#8a8a8a", ghost: "#b3aea5" },
                track: "#ebe8e0",
                bar: "#a8a39a",
                warning: "#a06a00",
                critical: "#9b2c2c",
            },
        },
    },
    plugins: [],
};
