import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",   // the React dev server (npm run dev must be running)
    supportFile: false,
    video: true,                        // saves a recording of the run in cypress/videos
  },
});
