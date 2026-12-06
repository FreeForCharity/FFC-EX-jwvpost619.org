// Self-hosted fonts. Every family is loaded with next/font/local from woff2
// files committed under src/fonts/, so `next build` never contacts Google.
// The Google Fonts loader (next/font/google) downloads from
// fonts.googleapis.com at build time, and a slow or failed fetch broke CI,
// Lighthouse and the Pages deploy (FreeForCharity/FFC-IN-Footer_Only_Template#163).
// __tests__/lib/fonts.test.ts fails if that loader comes back.
//
// Files are the @fontsource 5.3.0 builds, each family with its SIL Open Font
// License in src/fonts/<family>/LICENSE. A family with a variable build loads
// ONE `<family>-<subset>-wght-<style>.woff2` covering a weight range (the same
// single file the Google loader served); the others load one file per weight.
// These two families were loaded at runtime from a fonts.googleapis.com
// <link> in src/app/layout.tsx. Each declares its literal font-family, so
// public/assets/css/styles.css keeps working unchanged. (The module used to
// define Open Sans and EB Garamond, which nothing imported.)
//
// next/font/local requires literal options at module scope, which is why each
// family is spelled out rather than built by a helper.
import localFont from 'next/font/local'

// Outfit: body text (styles.css: font-family Outfit).
export const outfit = localFont({
  src: [
    { path: '../fonts/outfit/outfit-latin-wght-normal.woff2', weight: '100 900', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-outfit',
  declarations: [{ prop: 'font-family', value: 'Outfit' }],
  fallback: ['Helvetica Neue', 'Arial', 'sans-serif'],
  adjustFontFallback: 'Arial',
})

// Cormorant Garamond: headings (styles.css: font-family Cormorant Garamond).
export const cormorantGaramond = localFont({
  src: [
    {
      path: '../fonts/cormorant-garamond/cormorant-garamond-latin-wght-normal.woff2',
      weight: '300 700',
      style: 'normal',
    },
  ],
  display: 'swap',
  variable: '--font-cormorant-garamond',
  declarations: [{ prop: 'font-family', value: 'Cormorant Garamond' }],
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: 'Times New Roman',
})
