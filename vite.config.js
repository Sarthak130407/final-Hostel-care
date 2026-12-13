import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Project mein kai HTML pages hain, isliye build ke liye sabke naam yahan diye hain
const pages = ["index", "login", "dashboard", "register", "complaints", "details", "admin", "warden"];

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((page) => [page, page + ".html"]))
    }
  }
});
