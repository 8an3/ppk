// @ts-check
import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";
import v3ToV4Plugin from './plugins/v3tov4'
import autoGrid from './plugins/auto-grid'
import { freyrNgin, } from './freyr-ngin'
import postcss from 'postcss'
const themeNgin = freyrNgin.themeNgin
const fontUrls = freyrNgin.fontUrls
const fontsNgin = freyrNgin.fontsNgin
const presetsNgin = freyrNgin.presetsNgin
let PRESET
let FONT
let THEME
let MODE
let VERSION
let THEME_SWITCHER
let USE_CUSTOM_TYPOGRAPHY
let TYPOGRAPHY
let USE_FONT_WEIGHTS
let FONT_WEIGHTS
let USE_CUSTOM_THEME
let ADD_CUSTOM_COLORS
let CUSTOM_COLORS
let INJECT_CUSTOM_CSS
let CUSTOM_THEME
/* 
╭─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╮
|                                         FREYR: tailwind.config.ts Ngin                                              │
├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│  A fully configured Tailwind engine providing access to 46,060+ design combinations. By adjusting just three        │ 
│  values, you can transform the entire visual identity of your application.                                          │ 
│                                                                                                                     │ 
│  1. THEME:  Sets the core color palette with 75+ to choose from (Brand, Semantic, and Accent colors).                │ 
│  2. PRESET: Defines the "feel"—adjusting spacing, margins, and border-radius across 15 distinct systems.            │ 
│  3. FONT:   Select from 70+ curated typefaces optimized for readability and style.                                  │ 
│                                                                                                                     │  
│  Only selected assets are bundled into your build, ensuring maximum performance with zero runtime bloat.            │ 
│  UPDATE: At the bottom a section has been added allowing us to add customizations in a number of ways.              │ 
│                                                                                                                     │ 
│  If you wish to customize by adding or editing css, there are several objects available in order to do so.          │ 
│                                                                                                                     │ 
│  TYPOGRAPHY                                                                                                         │ 
│  By setting USE_CUSTOM_TYPOGRAPHY to true, you can supply your own typography settings in place of what is already  │ 
│  configured.                                                                                                        │ 
│                                                                                                                     │ 
│  FONT_WEIGHTS                                                                                                       │ 
│  If you wish to adjust the pre-configured font weight, you may do so by setting USE_FONT_WEIGHTS to true followed   │ 
│  by including your preferred settings within the obj.                                                               │ 
│                                                                                                                     │ 
│  CUSTOM_THEME                                                                                                       │ 
│  Setting USE_CUSTOM_THEME to true allows you to include your own tailwind css theme in place of what's available.   │ 
│  Thus making it so that you don't even have place your theme in the tailwind.css file.                              │ 
│                                                                                                                     │ 
│  CUSTOM_COLORS                                                                                                      │ 
│  Any custom colors added will be tacked onto the end of the root obj instead of replacing it entirely.              │ 
│                                                                                                                     │ 
│  INJECT_CUSTOM_CSS                                                                                                  │ 
│  If you have a specific library that needs custom css or if your including a custom design that needs css written,  │ 
│  you are free to include as much of it as you need here.                                                            │ 
│                                                                                                                     │ 
├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                                     │ 
│  Please select each of the following:                                                                               │ 
│  1. Theme                                                                                                           │ 
│  2. Preset                                                                                                          │ 
│  1. Font ( Not required, if left blank will default to the themes default )                                         │ 
│                                                                                                                     │ 
├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                        PRESET                                                       │ 
├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ 1. MODERN                       - Refined & Professional, tight, clean, high-performance feel.                      │ 
│                                 - 15% smaller spacing, tight layouts - Geist, Inter, Plus Jakarta Sans              │ 
│                                                                                                                     │ 
│ 2. CREATIVE                     - Lots of breathing room and very round shapes.                                     │ 
│                                 - Soft & Elegant - Outfit, Playfair Display, Montserrat                             │ 
│                                                                                                                     │ 
│ 3. TECHNICAL                    - Square corners, consistent spacing, "IDE" feel.                                   │ 
│                                 - Precision & Focus - JetBrains Mono, Fira Code, Geist Mono                         │ 
│                                                                                                                     │ 
│ 4. FINTECH                      - Maximum information density for dashboards.                                       │ 
│                                 - Data Heavy - IBM Plex Mono (numbers), Roboto, Source Code Pro                     │ 
│                                                                                                                     │ 
│ 5. LUXURY                       - Characterized by extreme letter spacing, thin borders, and huge breathing room.   │ 
│                                 - High-end & Sophisticated - Playfair Display, Lora, Montserrat (for subheaders)    │ 
│                                                                                                                     │ 
│ 6. BRUTALIST                    - Thick borders, no rounding, and high-contrast sizing.                             │ 
│                                 - Bold, Raw, & Experimental - Space Grotesk, IBM Plex Mono, Roboto Mono             │ 
│                                                                                                                     │ 
│ 7. EDITORIAL                    - Focuses on vertical rhythm and classic typesetting.                               │ 
│                                 - The New Yorker / Magazine Style - Source Serif 4, Merriweather, Libre Baskerville │ 
│                                                                                                                     │ 
│ 8. PLAYFUL                      - Thick "bouncy" borders and very round shapes.                                     │ 
│                                 - Mobile-First / Duolingo Style - Nunito, Delius Swash Caps, Poppins                │ 
│                                                                                                                     │ 
│ 9. MINIMALIST                   - Ultra-clean with subtle refinements, maximum clarity.                             │ 
│                                 - Calm & Spacious - SF Pro Display, Helvetica Neue, Inter                           │ 
│                                                                                                                     │ 
│ 10. GAMING                      - Aggressive sizing with heavy weights, cinematic impact.                           │ 
│                                 - Bold & Energetic - Rajdhani, Orbitron, Teko                                       │ 
│                                                                                                                     │ 
│ 11. MEDICAL                     - Clean, trustworthy, optimized for clinical readability.                           │ 
│                                 - Professional & Reliable - Source Sans Pro, Open Sans, Lato                        │ 
│                                                                                                                     │ 
│ 12. ECOMMERCE                   - Product-focused with strong visual hierarchy for pricing and CTAs.                │ 
│                                 - Conversion Optimized - Proxima Nova, Avenir, Work Sans                            │ 
│                                                                                                                     │ 
│ 13. CORPORATE                   - Conservative spacing with traditional letter-spacing for enterprise trust.        │ 
│                                 - Authoritative & Traditional - Calibri, Arial, Segoe UI                            │ 
│                                                                                                                     │ 
│ 14. RETRO                       - Squared-off with chunky weights, arcade and 80s computing aesthetics.             │ 
│                                 - Nostalgic & Pixel-Perfect - Press Start 2P, VT323, Courier Prime                  │
│                                                                                                                     │ 
│*/                                               PRESET = 'MODERN'                                                 /*│ 
├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                       FONT                                                          │ 
├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│ SANS-SERIF     - Inter, Roboto, Geist, Poppins, Montserrat, Outfit, Plus Jakarta Sans, DM Sans, Urbanist,           │ 
│                  Nunito, Lato, Barlow, Gabriela, Delius Swash Caps, Public Sans, Work Sans, Manrope, Figtree,       │ 
│                  Archivo                                                                                            │ 
│                                                                                                                     │ 
│ SERIF          - Merriweather, Playfair Display, Lora, Source Serif 4, Libre Baskerville, Space Grotesk,            │ 
│                  PT Serif, Fraunces, Cormorant Garamond, Crimson Pro, EB Garamond, Newsreader, DM Serif Display,    │ 
│                  Prata, Bodoni Moda, Young Serif                                                                    │ 
│                                                                                                                     │ 
│ MONO           - JetBrains Mono, Fira Code, Geist Mono, IBM Plex Mono, Roboto Mono, Space Mono,                     │ 
│                  Source Code Pro, Ubuntu Mono, Red Hat Mono, Cutive Mono, Nanum Gothic Coding                       │ 
│                                                                                                                     │ 
│ DISPLAY        - Sora, Bricolage Grotesque, Clash Display, Syne, Unbounded, Cabinet Grotesk, Righteous,             │ 
│                  Lexend, Kanit                                                                                      │ 
│                                                                                                                     │ 
│*/                                                  FONT = 'Geist'                                                 /*│ 
├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                        THEME                                                        │ 
├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                                                                                                     │ 
│                     Cirrus-Float                  Synthwave-Neon                        Geek-Blue                   │
│                  Metropolis-Sky-Scape                Solar-Flare                       Desert-Night                 │
│                   Mainframe-Terminal                Amazon-Jungle                    Cyber-Industrial               │
│                      Sonic-Pulse                     Cobalt-Ice                        Forest-Tech                  │
│                     Solstice-Heat                   Midas-Touch                       Oceanic-Sunset                │
│                      Polymer-Flow                  Amethyst-Stone                      Deep-Emerald                 │
│                    Vanguard-Strike                 Smoldering-Ember                  Deep-Sea-Navigator             │
│                     Tactical-Ops                     Acid-Trip                         Glacier-Blue                 │
│                     Meadow-Whisper                      Loki                        High-Alert-Crimson              │
│                    Studio-Apartment                   Silk-Petal                        Cyber-Pop                   │ 
│                      Terra-Verde                    Aqua-Glacier                       Forest-Tech-2                │
│                   Black-Velvet-Luxe                Nightshade-Venom                    Frozen-Deep                  │
│                     Blueprint-Grid                Another-Acid-Trip                    Pastel-Sorbet                │
│                     Sorbet-Swirl                      Deep-Abyss                       Modern-Retro                 │
│                     Office-Paper                  Fifth-Element-Aether                 Obsidian-Wine                │
│                    Twilight-Bloom                    True-Veridian                     Mineral-Forest               │
│                    Afterglow-Fade                     Deep-Teal                          Deep-Ocean                 │
│                  Monet-Impressionism              Interstellar-Nebula                   Retro-Arcade                │
│                     Espresso-High                    Granite-Top                       Vintage-Heritage             │
│                    Executive-Level                  Ti-Titanium-22                     Oceanic-Gradient             │
│                   Workplace-Chatter             Graphite-Neutron-Moderator              Crystal-Quartz              │
│                     Oracle-Vision                   Concrete-slab                         Deep-Void                 │
│                   Middle-Field-Canvas                 C-Carbon-6                         Dark-Crimson               │
│                                                                                                                     │ 
│                                                                                                                     │ 
│*/                                             THEME = 'Deep-Void'                                                 /*│  
│*/                                                MODE = 'dark'                                                    /*│ 
│*/                                               VERSION = 'v3'                                                    /*│ 
│*/                                             THEME_SWITCHER = false                                              /*│ 
├─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────┤
│                                              CUSTOM TYPOGRAPHY                                                      │ 
│                                                                                                                     │ 
│ If you would like to use other values instead of the provide options that are available through the ngin, you may   │
│ configure the following objects and values.                                                                         │ 
│                                                                                                                     │ 
│*/ USE_CUSTOM_TYPOGRAPHY = false                                                                                   /*│
│*/ USE_FONT_WEIGHTS = false                                                                                        /*│
│                                                                                                                     │ 
╰─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╯*/

TYPOGRAPHY = {
	h1: {
		fontSize: "1.875rem",
		fontWeight: "700",
		lineHeight: "1.25",
		letterSpacing: "-0.025em",
		textAlign: "center",
		"@media (min-width: 1024px)": {
			lineHeight: "1.1",
		},
	},
	h2: {
		marginTop: "0.75rem",
		color: "hsl(var(--muted-foreground))",
		fontWeight: "300",
		textAlign: "center",
	},
	h3: {
		fontWeight: "600",
		marginBottom: "1rem",
		marginTop: "1rem",
	},
	h4: {
		fontSize: "1.25rem",
		fontWeight: "600",
		marginBottom: "0.75rem",
		marginTop: "0.75rem",
	},
	h5: {
		fontSize: "1.125rem",
		fontWeight: "500",
		marginBottom: "0.5rem",
		marginTop: "0.5rem",
	},
	p: {
		textWrap: "balance",
		fontWeight: "300",
		color: "hsl(var(--foreground))",
		fontSize: "0.875rem",
	},
}
FONT_WEIGHTS = {
	thin: "100",
	light: "300",
	normal: "400",
	medium: "500",
	semibold: "600",
	bold: "700",
	black: "900",
}

/*
╭─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╮
│                                                CUSTOM COLORS                                                        │ 
│                                                                                                                     │ 
│ If you would like to use your own theme in place of the available options, set colors to "CUSTOM" and you will      │
│ be free to set the values as you wish. The ngin expects the colors to be bare hsl strings without the use of 'hsl()'│ 
│                                                                                                                     │ 
│*/ USE_CUSTOM_THEME = false                                                                                        /*│
│*/ ADD_CUSTOM_COLORS = true                                                                                        /*│
│                                                                                                                     │ 
│                                                    CUSTOM                                                           │ 
│                                                                                                                     │ 
│ Below you will find a value labeled 'INJECT_CUSTOM_CSS' where you are free to put whatever css classes your missing │ 
│ out on. Whether it be special px w or h for certain edge cases due to components, or whatever it may end up being   │ 
│ your free to place them and will be injected into the css, this being custom manual values it will be tacked onto   │ 
│ the end of the css code to make sure nothing interfers with css.                                                    │ 
│                                                                                                                     │ 
╰─────────────────────────────────────────────────────────────────────────────────────────────────────────────────────╯*/

CUSTOM_THEME = {
	"--background": '222.2 84% 4.9%',
	"--foreground": '210 40% 98%',
	"--card": '222.2 84% 4.9%',
	"--card-foreground": '210 40% 98%',
	"--popover": '222.2 84% 4.9%',
	"--popover-foreground": '210 40% 98%',
	"--primary": '217.2 91.2% 59.8%',
	"--primary-foreground": '222.2 47.4% 11.2%',
	"--secondary": '217.2 32.6% 17.5%',
	"--secondary-foreground": '210 40% 98%',
	"--muted": '217.2 32.6% 17.5%',
	"--muted-foreground": '215 20.2% 65.1%',
	"--accent": '217.2 32.6% 17.5%',
	"--accent-foreground": '210 40% 98%',
	"--destructive": '0 62.8% 30.6%',
	"--border": '217.2 32.6% 17.5%',
	"--input": '217.2 32.6% 17.5%',
	"--ring": '224.3 76.3% 48%',
	"--sidebar": "",
	"--sidebar-foreground": "",
	"--sidebar-primary": "",
	"--sidebar-primary-foreground": "",
	"--sidebar-accent": "",
	"--sidebar-accent-foreground": "",
	"--sidebar-border": "",
	"--sidebar-ring": "",

	"--chart-1": '220 70% 50%',
	"--chart-2": '160 60% 45%',
	"--chart-3": '30 80% 55%',
	"--chart-4": '280 65% 60%',
	"--chart-5": '340 75% 55%',

	"--font-sans": "",
	"--font-serif": "",
	"--font-mono": "",

	"--radius": '0.5rem',

	"--shadow-color": "",
	"--shadow-opacity": "",
	"--shadow-blur": "",
	"--shadow-spread": "",
	"--shadow-offset-x": "",
	"--shadow-offset-y": "",
	"--color-sky-300": "199, 95%, 74%",
	"--color-sky-400": "198, 93%, 60%",
	"--color-sky-800": "201, 90%, 27%",
	"--color-gray-100": "220, 14%, 96%",
	"--color-gray-300": "216, 12%, 84%",
	"--color-gray-700": "217, 19%, 27%",
	"--color-gray-950": "224, 71%, 4%",
	"--color-white": "0, 0%, 98%",
	"--spacing": "0.25rem",
	"--container-lg": "32rem",
	"--text-sm": "0.875rem",
	"--font-weight-medium": "500",
	"--font-weight-semibold": "600",
	"--radius-xl": "0.75rem",
	"--pattern-fg": "rgba(255,255,255,0.1)",
	"--border-blue": "206 100% 42%",
}
CUSTOM_COLORS = {
	"--border-blue": "206 100% 42%",
}
INJECT_CUSTOM_CSS = `
/* example, you have no size limits either so go nuts. */

`






// FONTS
// #region ====================================

const SELECTED_USE_CUSTOM_TYPOGRAPHY = USE_CUSTOM_TYPOGRAPHY
const SELECTED_USE_FONT_WEIGHTS = USE_FONT_WEIGHTS
const SELECTED_TYPOGRAPHY = TYPOGRAPHY
const SELECTED_FONT_WEIGHTS = FONT_WEIGHTS
const SELECTED_USE_CUSTOM_THEME = USE_CUSTOM_THEME
const SELECTED_CUSTOM_THEME = CUSTOM_THEME
const SELECTED_ADD_CUSTOM_COLORS = ADD_CUSTOM_COLORS
const SELECTED_THEME_SWITCHER = THEME_SWITCHER
const SELECTED_CUSTOM_COLORS = CUSTOM_COLORS
const SELECTED_INJECT_CUSTOM_CSS = INJECT_CUSTOM_CSS
const SELECTED_THEME = THEME
const SELECTED_MODE = MODE || 'dark'; // light, dark and for v3 use root instead of light
const SELECTED_VERSION = VERSION || 'v3'; // v3, v4
const SELECTED_PRESET = PRESET;
const SELECTED_FONT = FONT;
const FONT_OVERRIDE = FONT ? FONT : '' as keyof typeof fontsNgin | ''
// export const fontsNgin = fontsNginConst
// #endregion =================================
// PRESETS
// #region ====================================
// export const presetsNgin = presetsNginConst
// #endregion =================================
// THEMES
// #region ====================================
// export const themeNgin = themeNginConst
function getPresetThemeStyles(name: string) {
	if (name === 'css') { return null; }

	const preset = themeNgin[name];

	if (!preset) {
		console.warn(`Theme "${name}" not found, using default`);
		return null;
	}

	if (SELECTED_THEME_SWITCHER) {
		if (SELECTED_VERSION === 'v4') {
			return {
				light: preset.v4?.light || {},
				dark: preset.v4?.dark || {},
			};
		}
		return {
			root: preset.v3?.root || {},
			dark: preset.v3?.dark || {},
		};
	}

	if (SELECTED_VERSION === 'v4') { return preset.v4?.[SELECTED_MODE] || {}; }

	if (SELECTED_MODE === 'dark') { return preset.v3?.dark || {}; }

	return preset.v3?.root || preset.v3?.light || {};
}
// #endregion =================================
// SCALING
// #region ====================================
const scaleSpacing = (spacing, scale) => {
	return Object.entries(spacing).reduce((acc, [key, value]) => {
		if (typeof value === 'string' && value.endsWith('rem')) {
			const numValue = parseFloat(value)
			acc[key] = `${numValue * scale}rem`
		} else if (typeof value === 'string' && value.endsWith('px')) {
			const numValue = parseFloat(value)
			acc[key] = `${numValue * scale}px`
		} else {
			acc[key] = value
		}
		return acc
	}, {})
}

// #endregion =================================
// APPLY
// #region ====================================
const selectedPreset = presetsNgin[SELECTED_PRESET]

const getFontFamily = () => {
	if (FONT_OVERRIDE && fontsNgin[FONT_OVERRIDE]) {
		return {
			sans: fontsNgin[FONT_OVERRIDE],
			serif: fontsNgin[FONT_OVERRIDE],
			mono: fontsNgin[FONT_OVERRIDE],
		}
	}
	return selectedPreset.fontFamily || {}
}
// #endregion
// CONFIG
// #region ====================================
export default {
	darkMode: ["class"],
	content: ["./app/**/*.{js,jsx,ts,tsx}"],
	theme: {
		spacing: scaleSpacing(defaultTheme.spacing, selectedPreset.scale),
		extend: {
			borderRadius: selectedPreset.borderRadius,
			fontFamily: getFontFamily(),
			fontSize: selectedPreset.fontSize,
			fontWeight: SELECTED_USE_FONT_WEIGHTS ? SELECTED_FONT_WEIGHTS : {
				thin: '100',
				light: '300',
				normal: '400',
				medium: '500',
				semibold: '600',
				bold: '700',
				black: '900',
			},
			fontVariationSettings: { 'tight': "'opsz' 12", 'wide': "'opsz' 72", },
			colors: {
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: {
					DEFAULT: 'hsl(var(--background))',
					secondary: 'hsl(var(--background-secondary))'
				},
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
				sidebar: {
					DEFAULT: 'hsl(var(--sidebar))',
					foreground: 'hsl(var(--sidebar-foreground))',
					muted: {
						DEFAULT: 'hsl(var(--sidebar-muted))',
						foreground: 'hsl(var(--sidebar-muted-foreground))'
					},
					primary: 'hsl(var(--sidebar-primary))',
					'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
					accent: 'hsl(var(--sidebar-accent))',
					'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
					border: 'hsl(var(--sidebar-border))',
					ring: 'hsl(var(--sidebar-ring))'
				},
				chart: {
					'1': 'hsl(var(--chart-1))',
					'2': 'hsl(var(--chart-2))',
					'3': 'hsl(var(--chart-3))',
					'4': 'hsl(var(--chart-4))',
					'5': 'hsl(var(--chart-5))'
				},
				special: {
					DEFAULT: 'hsl(var(--special))',
					'muted-background': 'hsl(var(--special-muted-background))',
					border: 'hsl(var(--special-border))',
					foreground: 'hsl(var(--special-foreground))',
					'muted-foreground': 'hsl(var(--special-muted-foreground))'
				}
			},
			backgroundColor: { background: 'hsl(var(--background))' },
			keyframes: {
				'@keyframes shine': {
					'0%': { backgroundPosition: '0% 0%' },
					'50%': { backgroundPosition: '100% 100%' },
					'100%': { backgroundPosition: '0% 0%' },
				},
				'accordion-down': {
					from: { height: '0' },
					to: { height: 'var(--radix-accordion-content-height)' }
				},
				'accordion-up': {
					from: { height: 'var(--radix-accordion-content-height)' },
					to: { height: '0' }
				},
				'caret-blink': {
					'0%,70%,100%': { opacity: '1' },
					'20%,50%': { opacity: '0' }
				},
				float: {
					'0%, 100%': { transform: 'translateY(0px) scale(1)' },
					'50%': { transform: 'translateY(-20px) scale(1.05)' }
				},
				'pulse-glow': {
					'0%, 100%': { opacity: '0.3', transform: 'scale(1)' },
					'50%': { opacity: '0.6', transform: 'scale(1.1)' }
				},
				shimmer: {
					'0%': { backgroundPosition: '-200% 0' },
					'100%': { backgroundPosition: '200% 0' }
				},
				'spin-slow': {
					'0%': { transform: 'rotate(0deg)' },
					'100%': { transform: 'rotate(360deg)' }
				},
				'spin-slower': {
					'0%': { transform: 'rotate(0deg)' },
					'100%': { transform: 'rotate(-360deg)' }
				},
				'matrix-fade': {
					'0%, 100%': { opacity: '0' },
					'50%': { opacity: '1' }
				},
				click: {
					'0%, 100%': { transform: 'scale(1)' },
					'50%': { transform: 'scale(0.95)' }
				},
				move: {
					'0%': { transform: 'translateX(-200px)' },
					'100%': { transform: 'translateX(200px)' }
				},
				shine: {
					'0%': { backgroundPosition: '200% 0' },
					'25%': { backgroundPosition: '-200% 0' },
					'100%': { backgroundPosition: '-200% 0' }
				},
				gradientFlow: {
					'0%': { backgroundPosition: '0% 50%' },
					'50%': { backgroundPosition: '100% 50%' },
					'100%': { backgroundPosition: '0% 50%' }
				},
				"border-beam": {
					"100%": { "offset-distance": "100%", },
				},
			},
			transitionTimingFunction: {
				'smooth': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
				'bounce': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
				'spring': 'cubic-bezier(0.16, 1, 0.3, 1)',
				'overshoot': 'cubic-bezier(0.5, 0.85, 0.25, 1.1)',
				'overshoot-lg': 'cubic-bezier(0.5, 0.85, 0.25, 1.8)',
				'spring-bounce': 'cubic-bezier(0.16, 1, 0.3, 1.03)',
				'custom': 'var(--easing)',
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out',
				'caret-blink': 'caret-blink 1.25s ease-out infinite',
				float: 'float 6s ease-in-out infinite',
				'pulse-glow': 'pulse-glow 4s ease-in-out infinite',
				shimmer: 'shimmer 2s infinite',
				'spin-slow': 'spin-slow 3s linear infinite',
				'spin-slower': 'spin-slower 6s linear infinite',
				matrix: 'matrix-fade 0.5s ease-in-out infinite',
				click: 'click 0.3s ease-in-out',
				shine: 'shine 3s ease-out infinite',
				'gradient-flow': 'gradientFlow 10s ease 0s infinite normal none running',
				move: 'move 5s linear infinite',
				"border-beam": "border-beam calc(var(--duration)*1s) infinite linear",
			},
			typography: {
				DEFAULT: {
					css: SELECTED_USE_CUSTOM_TYPOGRAPHY ? SELECTED_TYPOGRAPHY : {
						h1: {
							fontSize: '1.875rem',
							fontWeight: '700',
							lineHeight: '1.25',
							letterSpacing: '-0.025em',
							textAlign: 'center',
							'@media (min-width: 1024px)': {
								lineHeight: '1.1'
							}
						},
						h2: {
							marginTop: '0.75rem',
							color: 'hsl(var(--muted-foreground))',
							fontWeight: '300',
							textAlign: 'center'
						},
						h3: {
							fontWeight: '600',
							marginBottom: '1rem',
							marginTop: '1rem'
						},
						h4: {
							fontSize: '1.25rem',
							fontWeight: '600',
							marginBottom: '0.75rem',
							marginTop: '0.75rem'
						},
						h5: {
							fontSize: '1.125rem',
							fontWeight: '500',
							marginBottom: '0.5rem',
							marginTop: '0.5rem'
						},
						p: {
							textWrap: 'balance',
							fontWeight: '300',
							color: 'hsl(var(--foreground))',
							fontSize: '0.875rem'
						}
					}
				}
			}
		}
	},
	plugins: [
		v3ToV4Plugin,
		autoGrid,
		function ({ addBase }: any) {
			addBase({
				".borderBeam": {
					"position": "absolute",
					"inset": "0",
					"pointer-events": "none",
					"border": "calc(var(--border-width, 1.5px)) solid transparent",
					"border-radius": "inherit",
					"-webkit-mask-clip": "padding-box, border-box !important",
					"mask-clip": "padding-box, border-box !important",
					"-webkit-mask-composite": "source-in, xor !important",
					"mask-composite": "intersect !important",
					"-webkit-mask": "linear-gradient(transparent, transparent), linear-gradient(white, white)",
					"mask": "linear-gradient(transparent, transparent), linear-gradient(white, white)",
					"will-change": "auto",
				},
				".borderBeam::after": {
					"content": "",
					"position": "absolute",
					"aspect-ratio": "1/1",
					"width": "calc(var(--size, 200px))",
					"background": "linear-gradient(to left, var(--color-from, #ffaa40), var(--color-to, #9c40ff), transparent)",
					"offset-anchor": "calc(var(--anchor, 90)) 50%",
					"offset-path": "rect(0 auto auto 0 round calc(var(--size)))",
					"animation": "border-beam calc(var(--duration, 15s)) infinite linear",
					"animation-delay": "calc(var(--delay, 0s))",
					"will-change": "auto",
				},
				'@keyframes glimmer': { '0%': { opacity: '0.1', }, '50%': { opacity: '0.6', }, '100%': { opacity: '0.1', } },
				'html, body': { margin: '0', padding: '0', boxSizing: 'border-box', },
				'*': { borderColor: 'hsl(var(--border))', },
				'.no-select': {
					'-webkit-user-select': 'none',
					'-moz-user-select': 'none',
					'-ms-user-select': 'none',
					'user-select': 'none',
				},
				'.carousel-container': { 'user-select': 'none', },
				'.carousel-container:active': { 'user-select': 'none', },
				'.format-active': { 'background-color': 'hsl(var(--background))', 'color': 'hsl(var(--foreground))', },
				'.markdown-preview': { 'color': 'hsl(var(--foreground))', },
				'.markdown-preview h1': { 'color': 'hsl(var(--foreground))', },
				'.markdown-preview h2': { 'color': 'hsl(var(--foreground))', },
				'.markdown-preview h3': { 'color': 'hsl(var(--foreground))', },
				'.markdown-preview a': { 'color': 'hsl(var(--foreground))', 'text-decoration': 'underline', },
				'.markdown-preview code': { 'background-color': 'hsl(var(--muted))', 'color': 'hsl(var(--primary))', 'padding': '0.2rem 0.4rem', 'border-radius': '0.25rem', },
				'.markdown-preview pre': {
					'background-color': 'hsl(var(--muted))',
					'padding': '1rem',
					'border-radius': '0.5rem',
					'overflow-x': 'auto',
				},
				'.mermaid-react': {
					'margin': '1rem 0',
					'min-height': '200px',
					'background': 'hsl(var(--background))',
					'border-radius': '0.5rem',
					'padding': '1rem',
				},
				'.katex': { 'font-size': '1.1em', 'padding': '0.5rem 0', },
				'.dark .mermaid-react': { 'background': 'hsl(var(--background))', },
				'.dimmed-line': { 'opacity': '0.5', 'transition': 'opacity 0.2s ease', },
				'.focused-line': { 'opacity': '1', },
				'[data-typewriter-SELECTED_MODE]': { 'scroll-padding': '50vh', },
				'.ToolbarPlugin__dialogActions': {
					'display': 'flex',
					'flex-direction': 'row',
					'justify-content': 'right',
					'margin-top': '20px',
				},
				'.ToolbarPlugin__dialogButtonsList': {
					'display': 'flex',
					'flex-direction': 'column',
					'justify-content': 'right',
					'margin-top': '20px',
				},
				'.ToolbarPlugin__dialogButtonsList button': { 'margin-bottom': '20px', },
				'html': { 'scroll-behavior': 'smooth', },
				'[data-observe-section]': { 'scroll-margin-top': '100px', },
				'.recharts-line path, .recharts-bar-rectangle': { 'stroke': 'hsl(var(--primary)) !important', 'fill': 'hsl(var(--primary)) !important', },
				'.recharts-tooltip, .recharts-legend-item': { 'color': 'var(--primary) !important', },
				'.focus-SELECTED_MODE-active': {
					'background': '#f5f5f5',
					'padding': '20px',
					'border-radius': '4px',
					'box-shadow': '0 0 0 2px #007bff',
				},
				'.table-cell': { 'width': '100%', 'border': '1px solid var(--border)', },
				'table.EditorTheme__table td, table.EditorTheme__table th': {
					'border': '1px solid var(--border) !important',
					'padding': '8px',
					'min-width': '75px',
				},
				'table.EditorTheme__table th': { 'background': 'var(--muted)', 'font-weight': 'bold', },
				'.move-SELECTED_MODE-active': { 'transition': 'all 0.2s ease', },
				'.move-SELECTED_MODE-active .item': { 'cursor': 'grabbing !important', },
				'.move-SELECTED_MODE-active .item:hover': { 'background-color': 'rgba(59, 130, 246, 0.1)', },
				'.theme-overlay': {
					'z-index': '2147483643 !important',
					'position': 'fixed !important',
					'top': '0 !important',
					'left': '0 !important',
					'width': '100vw !important',
					'height': '100vh !important',
					'background': 'rgba(0, 0, 0, 0.6) !important',
				},
				'.theme-container': { 'z-index': '2147483644 !important', },
				'.theme-buttons': { 'z-index': '2147483646 !important', },
				'.theme-flying-theme': { 'z-index': '2147483647 !important', },
				'.theme-main-button': { 'z-index': '2147483645 !important', },
				'::-webkit-scrollbar': { 'width': '10px', 'height': '10px', },
				'::-webkit-scrollbar-track': { 'background-color': 'hsl(var(--muted))', 'border-radius': '0.25rem', },
				'::-webkit-scrollbar-thumb': { 'background-color': 'hsl(var(--primary) / 0.3)', 'border-radius': '0.25rem', },
				'::-webkit-scrollbar-thumb:hover': { 'background-color': 'hsl(var(--primary))', },
			});
			if (SELECTED_THEME === 'css') { return; }

			const themeStyles = getPresetThemeStyles(SELECTED_THEME);
			if (themeStyles) {
				if (SELECTED_THEME_SWITCHER) {
					const lightVars = Object.entries(themeStyles.light || themeStyles.root || {}).reduce((acc, [key, value]) => {
						acc[`--${key}`] = value;
						return acc;
					}, {} as Record<string, string>);

					const darkVars = Object.entries(themeStyles.dark || {}).reduce((acc, [key, value]) => {
						acc[`--${key}`] = value;
						return acc;
					}, {} as Record<string, string>);

					addBase({
						':root': lightVars,
						'.dark': darkVars,
					});
				} else {
					const vars = Object.entries(themeStyles).reduce((acc, [key, value]) => {
						acc[`--${key}`] = value;
						return acc;
					}, {} as Record<string, string>);

					addBase({
						':root': vars,
					});
				}
			}
			/**	if (themeStyles) {
					// Convert theme values to CSS variables
					const lightVars = Object.entries(themeStyles.light).reduce((acc, [key, value]) => {
						acc[`--${key}`] = value;
						return acc;
					}, {} as Record<string, string>);
	
					const darkVars = Object.entries(themeStyles.dark).reduce((acc, [key, value]) => {
						acc[`--${key}`] = value;
						return acc;
					}, {} as Record<string, string>);
	
					addBase({
						':root': lightVars,
						'.dark': darkVars,
					});
				} */
			if (SELECTED_MODE === 'dark') {
				addBase({
					'html': {
						'@apply dark': {},
					},
				});
			}

			if (SELECTED_USE_CUSTOM_THEME) {
				const customVars = Object.entries(SELECTED_CUSTOM_THEME).reduce((acc, [key, value]) => {
					if (value !== '') acc[key] = value;
					return acc;
				}, {} as Record<string, string>);
				addBase({ ':root': customVars });
			}

			if (SELECTED_ADD_CUSTOM_COLORS) {
				const colorVars = Object.entries(SELECTED_CUSTOM_COLORS).reduce((acc, [key, value]) => {
					if (value !== '') acc[key] = value;
					return acc;
				}, {} as Record<string, string>);
				addBase({ ':root': colorVars });
			}

			if (SELECTED_INJECT_CUSTOM_CSS && SELECTED_INJECT_CUSTOM_CSS.trim() !== '') {
				const parsed = postcss.parse(SELECTED_INJECT_CUSTOM_CSS);
				parsed.walkRules((rule: any) => {
					addBase({
						[rule.selector]: rule.nodes.reduce((acc: any, decl: any) => {
							if (decl.type === 'decl') acc[decl.prop] = decl.value;
							return acc;
						}, {})
					});
				});
			}
		},

		require("tailwindcss-animate"),
		require("@tailwindcss/typography")
	]
} satisfies Config;
// #endregion
// #region
// @freyr-sidebar-config-start
export const FREYR_CONFIG = {
	SELECTED_USE_CUSTOM_TYPOGRAPHY: SELECTED_USE_CUSTOM_TYPOGRAPHY,
	SELECTED_USE_FONT_WEIGHTS: SELECTED_USE_FONT_WEIGHTS,
	SELECTED_TYPOGRAPHY: SELECTED_TYPOGRAPHY,
	SELECTED_FONT_WEIGHTS: SELECTED_FONT_WEIGHTS,
	SELECTED_USE_CUSTOM_THEME: SELECTED_USE_CUSTOM_THEME,
	SELECTED_CUSTOM_THEME: SELECTED_CUSTOM_THEME,
	SELECTED_ADD_CUSTOM_COLORS: SELECTED_ADD_CUSTOM_COLORS,
	SELECTED_THEME_SWITCHER: SELECTED_THEME_SWITCHER,
	SELECTED_CUSTOM_COLORS: SELECTED_CUSTOM_COLORS,
	SELECTED_INJECT_CUSTOM_CSS: SELECTED_INJECT_CUSTOM_CSS,
	SELECTED_THEME: SELECTED_THEME,
	SELECTED_MODE: SELECTED_MODE,
	SELECTED_VERSION: SELECTED_VERSION,
	SELECTED_PRESET: SELECTED_PRESET,
	SELECTED_FONT: SELECTED_FONT,
	FONT_OVERRIDE: FONT_OVERRIDE,
}
// @freyr-sidebar-config-end
// #endregion

