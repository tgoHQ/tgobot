import { defineConfig } from "knip/config";

export default defineConfig({
	entry: [
		"src/commands/**/*.ts",
		"src/listeners/**/*.ts",
		"src/interaction-handlers/**/*.ts",
	],
});
