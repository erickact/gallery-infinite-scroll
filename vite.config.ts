import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import { defineConfig, type PluginOption } from "vite";

const tailwindcssPlugin = tailwindcss() as PluginOption;

// https://vite.dev/config/
export default defineConfig({
	plugins: [react(), tailwindcssPlugin],
	resolve: {
		alias: {
			"@": path.resolve(__dirname, "./src"),
		},
	},
});
