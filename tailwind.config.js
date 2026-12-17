/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
    theme: {
        extend: {
            colors: {
                navy: '#102B46',
                royal: '#1769AA',
                orange: '#F07828',
                gold: '#E8B64B',
                concrete: '#AEB8C2',
                offwhite: '#F7F8FA',
                charcoal: '#171C22',
            },
            fontFamily: {
                display: ['Sora', 'Space Grotesk', 'sans-serif'],
                sans: ['Manrope', 'Plus Jakarta Sans', 'system-ui', 'sans-serif'],
                mono: ['Space Grotesk', 'monospace'],
            },
        },
    },
    plugins: [],
};
