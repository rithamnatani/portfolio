/** @type {import('tailwindcss').Config} */
export default {
    content: ['./src/**/*.{html,js,svelte,ts}'],
    theme: {
        extend: {}
    },
    plugins: [require('daisyui')],
    daisyui: {
        themes: [
            {
                light: {
                    "primary": "#0070f3",
                    "secondary": "#7928ca",
                    "accent": "#50e3c2",
                    "neutral": "#1a1a2e",
                    "base-100": "#ffffff",
                    "base-200": "#f5f5f5",
                    "base-300": "#e5e5e5",
                    "base-content": "#171717",
                    "info": "#00a8ff",
                    "success": "#50e3c2",
                    "warning": "#f5a623",
                    "error": "#e00",
                }
            },
            {
                dark: {
                    "primary": "#0070f3",
                    "secondary": "#7928ca",
                    "accent": "#50e3c2",
                    "neutral": "#1a1a2e",
                    "base-100": "#111111",
                    "base-200": "#1a1a1a",
                    "base-300": "#252525",
                    "base-content": "#ededed",
                    "info": "#00a8ff",
                    "success": "#50e3c2",
                    "warning": "#f5a623",
                    "error": "#e00",
                }
            }
        ],
        darkTheme: 'dark'
    }
};
