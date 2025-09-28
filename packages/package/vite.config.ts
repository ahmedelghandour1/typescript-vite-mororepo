import { defineConfig } from "vite";
import react from "@vitejs/plugin-react"; // or vue/svelte plugin
import tsconfigPaths from "vite-tsconfig-paths";

export default defineConfig({
    plugins: [react(), tsconfigPaths()],
    test: {
        globals: true,
        environment: "jsdom",
        coverage: {
            provider: "v8",
            reporter: ["text", "json", "html"]
        }
    }
});
