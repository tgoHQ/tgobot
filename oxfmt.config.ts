import { defineConfig } from "oxfmt";

export default defineConfig({
	useTabs: true,
	printWidth: 80,
	sortPackageJson: false,
	ignorePatterns: ["pnpm-lock.yaml"],
});
