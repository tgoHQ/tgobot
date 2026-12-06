import type { CronJob } from "#jobs/index";
import { homeGuild } from "#util/discordObjects";
import { getDuration } from "#util/getDuration";

export const disableDms: CronJob = {
	// run every 12 hours at midnight and noon
	schedule: "0 0,12 * * *",
	execute: async () => {
		await homeGuild.setIncidentActions({
			dmsDisabledUntil: new Date(Date.now() + getDuration.hours(12)),
		});
	},
};
