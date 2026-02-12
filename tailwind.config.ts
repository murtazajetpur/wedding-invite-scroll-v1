import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            colors: {
                background: "var(--background)",
                foreground: "var(--foreground)",
                ivory: "#fffff0",
                gold: "#ffd700",
                burgundy: "#800020",
            },
            fontFamily: {
                serif: ["Cinzel", "serif"],
                sans: ["Lato", "sans-serif"],
            },
            height: {
                '1400ch': '1400vh',
            }
        },
    },
    plugins: [],
};
export default config;
