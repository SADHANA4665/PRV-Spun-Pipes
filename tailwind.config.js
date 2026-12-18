/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                dark: '#111111',
                charcoal: '#202020',
                orange: '#E87524',
                concrete: '#A6A6A6',
                offwhite: '#F5F5F2',
                navy: '#102B46',
                royal: '#1769AA',
            },
            fontFamily: {
                display: ['Sora', 'Space Grotesk', 'sans-serif'],
                sans: ['Manrope', 'Inter', 'system-ui', 'sans-serif'],
                mono: ['Space Grotesk', 'monospace'],
            },
        },
    },
    plugins: [],
};
