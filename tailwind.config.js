import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

export default {
    content: [
        './vendor/laravel/framework/src/Illuminate/Pagination/resources/views/*.blade.php',
        './storage/framework/views/*.php',
        './resources/views/**/*.blade.php',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Inter', 'Figtree', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                primary: {
                    50: '#ecfeff',
                    100: '#cffafe',
                    200: '#a5f3fc',
                    300: '#67e8f9',
                    400: '#22d3ee',
                    500: '#06b6d4',
                    600: '#0891b2',
                    700: '#0e7490',
                    800: '#155e75',
                    900: '#164e63',
                    950: '#083344',
                },
                hydro: {
                    50: '#f0fdfa',
                    100: '#ccfbf1',
                    200: '#99f6e4',
                    300: '#5eead4',
                    400: '#2dd4bf',
                    500: '#14b8a6',
                    600: '#0d9488',
                    700: '#0f766e',
                    800: '#115e59',
                    900: '#134e4a',
                },
                ocean: {
                    50: '#eff6ff',
                    100: '#dbeafe',
                    200: '#bfdbfe',
                    300: '#93c5fd',
                    400: '#60a5fa',
                    500: '#3b82f6',
                    600: '#2563eb',
                    700: '#1d4ed8',
                    800: '#1e40af',
                    900: '#1e3a8a',
                },
                aqua: {
                    50: '#f0fdfa',
                    100: '#e0f8f3',
                    200: '#b0f0e3',
                    300: '#70e3cd',
                    400: '#2dd4b7',
                    500: '#14b89e',
                    600: '#0d9482',
                    700: '#0f7668',
                },
            },
            boxShadow: {
                'card': '0 1px 3px 0 rgb(0 0 0 / 0.04), 0 1px 2px -1px rgb(0 0 0 / 0.06)',
                'glow': '0 0 20px -4px rgba(6, 182, 212, 0.35), 0 0 40px -8px rgba(6, 182, 212, 0.15)',
                'glow-sm': '0 0 12px -4px rgba(6, 182, 212, 0.3)',
                'glow-teal': '0 0 25px -6px rgba(20, 184, 166, 0.4)',
            },
            keyframes: {
                'wave': {
                    '0%': { transform: 'translateX(0)' },
                    '100%': { transform: 'translateX(-50%)' },
                },
                'float-particle': {
                    '0%, 100%': { transform: 'translateY(0) translateX(0)', opacity: '0.3' },
                    '25%': { transform: 'translateY(-20px) translateX(10px)', opacity: '0.6' },
                    '50%': { transform: 'translateY(-10px) translateX(-5px)', opacity: '0.4' },
                    '75%': { transform: 'translateY(-30px) translateX(15px)', opacity: '0.7' },
                },
                'glow-pulse': {
                    '0%, 100%': { boxShadow: '0 0 12px -4px rgba(6, 182, 212, 0.3)' },
                    '50%': { boxShadow: '0 0 30px -4px rgba(20, 184, 166, 0.5)' },
                },
                'water-ripple': {
                    '0%': { transform: 'scale(1)', opacity: '0.4' },
                    '100%': { transform: 'scale(2.5)', opacity: '0' },
                },
                'fade-in-up': {
                    '0%': { opacity: '0', transform: 'translateY(24px)' },
                    '100%': { opacity: '1', transform: 'translateY(0)' },
                },
                'scale-glow': {
                    '0%': { transform: 'scale(1)', boxShadow: '0 0 12px -4px rgba(6, 182, 212, 0.3)' },
                    '100%': { transform: 'scale(1.05)', boxShadow: '0 0 30px -4px rgba(20, 184, 166, 0.5)' },
                },
                'slide-in-right': {
                    '0%': { opacity: '0', transform: 'translateX(30px)' },
                    '100%': { opacity: '1', transform: 'translateX(0)' },
                },
                'chart-rise': {
                    '0%': { height: '0%' },
                    '100%': { height: 'var(--h)' },
                },
            },
            animation: {
                'wave': 'wave 8s linear infinite',
                'wave-slow': 'wave 12s linear infinite',
                'float-particle': 'float-particle 6s ease-in-out infinite',
                'float-particle-slow': 'float-particle 9s ease-in-out infinite',
                'float-particle-slower': 'float-particle 12s ease-in-out infinite',
                'glow-pulse': 'glow-pulse 2.5s ease-in-out infinite',
                'water-ripple': 'water-ripple 2s ease-out infinite',
                'fade-in-up': 'fade-in-up 0.6s ease-out both',
                'scale-glow': 'scale-glow 0.3s ease-out both',
                'slide-in-right': 'slide-in-right 0.5s ease-out both',
                'chart-rise': 'chart-rise 1s ease-out both',
            },
        },
    },

    plugins: [forms],
};
