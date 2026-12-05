import type { CronJob } from "#jobs/index";
import { setRotatingPresence } from "#lib/rotatePresence";

export const rotatePresence: CronJob = {
	// every day at midnight
	schedule: "0 0 * * *",
	execute: setRotatingPresence,
};
