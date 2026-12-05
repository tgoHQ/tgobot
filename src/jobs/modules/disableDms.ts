import type { CronJob } from "#jobs/index";
import { GUILD } from "#lib/loadDiscordObjects";
import { getDuration } from "#util/getDuration";

export const disableDms: CronJob = {
	// run every 12 hours at midnight and noon
	schedule: "0 0,12 * * *",
	execute: async () => {
		const guild = await GUILD();
		await guild.setIncidentActions({
			dmsDisabledUntil: new Date(Date.now() + getDuration.hours(12)),
		});
	},
};
