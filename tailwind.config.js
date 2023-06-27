/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx}",
        "./src/components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        colors: {
            "main": "#718FAD",
            "light-accent": "#8CC5DC",
            "dark-accent": "#6D6B6B",
            "light-shade": "#FAF9F9",
            "dark-shade": "#2A2930",
            "cyan": "#01C9F3",
            "navy": "#005B9B",
            "light-teal": "#E6F4F1",
            "cream": "#FCFCF4",
            "neutral": "#97AFB9",
        },
        extend: {},
    },
    plugins: [],
}
