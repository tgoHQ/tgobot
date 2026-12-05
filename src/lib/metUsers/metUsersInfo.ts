import { ContainerBuilder } from "discord.js";

import { colors } from "#config/colors";
import { CHANNEL_BOTS } from "#lib/loadDiscordObjects";
import { irlCommandMention } from "#lib/metUsers/metUsersCommand";
import { removeTabs } from "#util/removeTabs";

/** message component explaining the Met IRL system */
export async function buildMetUsersInfo() {
	const recordMention = await irlCommandMention("record");
	const checkMention = await irlCommandMention("check");
	const botsChannel = await CHANNEL_BOTS();

	return new ContainerBuilder()
		.setAccentColor(colors.staffGreen.decimal)
		.addTextDisplayComponents((text) =>
			text.setContent(
				removeTabs(`
					## About Met IRL
					Met IRL is a record of which server members have met each other in person. Before you choose to meet up with someone, you can see who they've met previously and DM those people to ask how it went. It's also a way to show off how many people from the server you've met.
				`),
			),
		)
		.addSeparatorComponents((separator) => separator)
		.addTextDisplayComponents((text) =>
			text.setContent(
				removeTabs(`
					### Recording someone you met
					After you meet up with someone, use ${recordMention}. It shows on both of your lists, and the other person gets a ping in ${botsChannel}.

					### Checking who someone has met
					Use ${checkMention}, or right-click someone and choose **Apps > Check Met IRL**.

					-# Only mods can remove a record. If someone recorded meeting you and it didn't happen, let the mods know.
				`),
			),
		);
}
