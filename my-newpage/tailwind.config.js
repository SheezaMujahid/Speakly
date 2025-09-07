/** @type {import('tailwindcss').Config} */
export default {
content: [
'./index.html',
'./src/**/*.{js,ts,jsx,tsx}',
],
theme: {
extend: {
colors: {
brand: {
50: '#eef7ff',
100: '#d9efff',
200: '#bfe4ff',
300: '#99d3ff',
400: '#6ab8ff',
500: '#3a9bff', // primary blue
600: '#1f7fe6',
700: '#1760b3',
800: '#124a8a',
900: '#0e386a',
},
ink: '#0e1b2c',
},
boxShadow: {
soft: '0 10px 30px rgba(16, 24, 40, 0.08)',
lifted: '0 20px 60px rgba(16, 24, 40, 0.10)'
},
borderRadius: {
xl2: '1rem',
},
backgroundImage: {
'radial-spot': 'radial-gradient(800px 400px at var(--x,50%) var(--y,20%), rgba(58,155,255,0.15), transparent 60%)',
},
},
},
plugins: [],
}