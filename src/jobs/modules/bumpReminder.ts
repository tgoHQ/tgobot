import type { CronJob } from "#jobs/index";
import { channels } from "#util/discordObjects";

export const bumpReminder: CronJob = {
	// at midnight every 3 days
	schedule: "0 0 * * *",
	execute: async () => {
		await channels.bots.send(
			"🔔 **Reminder:** Bump the server with </bump:947088344167366698>!",
		);
	},
};
