/** @type {import('tailwindcss').Config} */
export default {
    darkMode: ["class"],
    content: [
    "./src/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
  	extend: {
		screens: {
			'1md': '1160px'
		},
		
  		boxShadow: {
  			text: '2px 2px 4px rgba(0,0,0,0.3)'
  		},
  		fontFamily: {
  			sans: [
  				'Inter',
  				'sans-serif'
  			],
  			heading: [
  				'Poppins',
  				'sans-serif'
  			]
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
			bg: "var(--bg)",
			text: "var(--text)",
			neutral_text: "var(--neutral_text)",
			brand_text: "var(--brand_text)",
			card: "var(--card)",
			icon: "var(--icon)",
			contrast_card: "var(--contrast_card)",
			primary: "var(--primary)",
			secondary: "var(--secondary)",
			contrast_primary: "var(--contrast_primary)",
			light_primary: "var(--light_primary)",
			shadow: "var(--shadow)",
			border: "var(--border)",
			modal: "var( --modal)",
			status_success: "var(--status-success)",
			status_warning: "var(--status-warning)",
			status_danger: "var(--status-danger)",
			placeholder: "var(--placeholder)",
			label: "var(--label)",
			palette: {
				main: {
					100: '#038c8c18',
					500: '#048ABF',
					800: '#0477BF',
					900: '#0368a7',
				},
				secondary: {
					900: '#038C8C',
				},
				mark: {
					900: '#024873',
				}
			},

  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			primaryt: {
  				DEFAULT: 'hsl(var(--primary))',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondaryt: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			chart: {
  				'1': 'hsl(var(--chart-1))',
  				'2': 'hsl(var(--chart-2))',
  				'3': 'hsl(var(--chart-3))',
  				'4': 'hsl(var(--chart-4))',
  				'5': 'hsl(var(--chart-5))'
  			}
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}

