import type { CronJob } from "#jobs/index";
import { guild } from "#lib/discordObjects";
import { getDuration } from "#util/getDuration";

export const disableDms: CronJob = {
	// run every 12 hours at midnight and noon
	schedule: "0 0,12 * * *",
	execute: async () => {
		await guild.setIncidentActions({
			dmsDisabledUntil: new Date(Date.now() + getDuration.hours(12)),
		});
	},
};
