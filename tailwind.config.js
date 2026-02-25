/** @type {import('tailwindcss').Config} */
module.exports = {
	darkMode: ['class'],
	content: [
		'./pages/**/*.{js,jsx}',
		'./components/**/*.{js,jsx}',
		'./app/**/*.{js,jsx}',
		'./src/**/*.{js,jsx}',
	],
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px',
			},
		},
		extend: {
			colors: {
				background: 'var(--bg)',
				foreground: 'var(--text)',
				card: {
					DEFAULT: 'var(--card)',
					foreground: 'var(--text)',
				},
				border: 'var(--border)',
				input: 'var(--border)',
				primary: {
					DEFAULT: 'var(--accent)',
					foreground: 'var(--btnText)',
				},
				secondary: {
					DEFAULT: 'var(--accent2)',
					foreground: 'var(--text)',
				},
				muted: {
					DEFAULT: 'var(--card)',
					foreground: 'var(--muted)',
				},
				accent: {
					DEFAULT: 'var(--accent)',
					foreground: 'var(--btnText)',
				},
				danger: 'var(--danger)',
			},
			borderRadius: {
				'2xl': 'calc(var(--radius) + 8px)',
				xl: 'calc(var(--radius) + 4px)',
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 4px)',
				sm: 'calc(var(--radius) - 8px)',
			},
			boxShadow: {
				'accent-glow': '0 0 12px rgba(0, 229, 255, 0.5)',
			},
			keyframes: {
				'accordion-down': {
					from: { height: 0 },
					to: { height: 'var(--radix-accordion-content-height)' },
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: 0 },
				},
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
			},
		},
	},
	plugins: [require('tailwindcss-animate')],
};