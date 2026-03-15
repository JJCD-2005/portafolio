const config: import('tailwindcss').Config = {
  content: [
  "./app/**/*.{js,ts,jsx,tsx,mdx}",
  "./components/**/*.{js,ts,jsx,tsx,mdx}",
  "./src/**/*.{js,ts,jsx,tsx,mdx}", // Por si acaso usas src
],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;