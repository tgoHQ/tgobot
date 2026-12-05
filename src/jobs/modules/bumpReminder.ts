import type { CronJob } from "#jobs/index";
import { CHANNEL_BOTS } from "#lib/loadDiscordObjects";

export const bumpReminder: CronJob = {
	// at midnight every 3 days
	schedule: "0 0 * * *",
	execute: async () => {
		const channel = await CHANNEL_BOTS();

		await channel.send(
			"🔔 **Reminder:** Bump the server with </bump:947088344167366698>!",
		);
	},
};
