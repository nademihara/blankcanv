/** @type {import('tailwindcss').Config} */
export default {
  // File yang di-scan buat nyari utility class yang kepakai.
  // Kalau nambah class Tailwind baru di file ini, pastiin masuk daftar sini.
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx,html}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Dipakai sama class `font-segoe` di index.html
        segoe: ['"Segoe UI"', "system-ui", "-apple-system", "sans-serif"],
      },
    },
  },
  plugins: [],
};
