/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Cohesive Modern Specialty Coffee Palette
        // Porcelain + Pure White + Deep Botanical Forest + Espresso Ink + Muted Caramel
        espresso: '#1C1917',   // Warm deep charcoal-espresso ink (headings & dark footer)
        roast: '#1E3932',      // Signature Deep Botanical Coffee-Leaf Forest Green
        'roast-dark': '#152A24',
        crema: '#FAF9F6',      // Silky porcelain off-white primary canvas
        paper: '#F2EFEA',      // Soft oat/linen studio surface for cards & images
        surface: '#E8E3DB',    // Subtle hover/border warm neutral
        bean: '#8C6A4A',       // Refined muted caramel-bronze accent
        ember: '#1E3932',      // Primary brand action color (Botanical Forest, zero garish orange!)
        gold: '#C4A484',       // Subtle champagne-caramel accent for dark luxury sections
        stone: '#6B6661',      // Clean warm slate muted text (AA contrast)
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      letterSpacing: {
        editorial: '0.12em',
        wideLabel: '0.16em',
        tightDisplay: '-0.03em',
      },
      borderRadius: {
        none: '0px',
        xs: '6px',
        sm: '8px',
        DEFAULT: '10px',
        md: '12px',
        lg: '16px',
        xl: '20px',
        '2xl': '24px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      maxWidth: {
        editorial: '1380px',
      },
      boxShadow: {
        subtle: '0 1px 2px rgba(28, 25, 23, 0.04), 0 6px 20px rgba(28, 25, 23, 0.04)',
        card: '0 4px 24px -4px rgba(28, 25, 23, 0.07)',
        elevated: '0 20px 50px -12px rgba(28, 25, 23, 0.16)',
      },
    },
  },
  plugins: [],
};
