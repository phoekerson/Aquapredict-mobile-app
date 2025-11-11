/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./app/**/*.{js,jsx,ts,tsx}',
		'./components/**/*.{js,jsx,ts,tsx}',
	],
	theme: {
		extend: {
			colors: {
				background: 'hsl(0 0% 100%)',
				foreground: 'hsl(142 72% 7%)',
				primary: {
					DEFAULT: 'hsl(142 71% 45%)',
					foreground: 'hsl(0 0% 100%)',
				},
				secondary: {
					DEFAULT: 'hsl(142 30% 94%)',
					foreground: 'hsl(142 72% 7%)',
				},
				muted: {
					DEFAULT: 'hsl(142 30% 96%)',
					foreground: 'hsl(142 15% 35%)',
				},
				border: 'hsl(142 30% 90%)',
				input: 'hsl(142 30% 90%)',
				ring: 'hsl(142 71% 45%)',
			},
			borderRadius: {
				lg: '12px',
			},
			boxShadow: {
				soft: '0 8px 24px rgba(16, 95, 60, 0.08)',
				halo: '0 0 0 8px rgba(16, 185, 129, 0.15)',
			},
		},
	},
	plugins: [],
};


