import { defineConfig } from "cypress"

export default defineConfig({
  e2e: {
    viewportWidth: 371,
    viewportHeight: 812,
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
    baseUrl: "http://localhost:5173",
  },
})
