import { defineConfig } from "knip/config";

export default defineConfig({
	entry: [
		"src/commands/**/*.ts",
		"src/listeners/**/*.ts",
		"src/interaction-handlers/**/*.ts",
		// imported by the compiled output of every .tsx file, via tsconfig's jsxImportSource
		"src/components/jsx-runtime.ts",
	],
	// tsconfig's jsxImportSource, which Knip reads as a package name
	ignoreUnresolved: ["#components"],
});
