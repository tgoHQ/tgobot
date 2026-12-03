import { ContainerBuilder } from "discord.js";
import { colors } from "#util/colors";
import { removeTabs } from "#util/removeTabs";
import { VISIBILITY_DELAY_TEXT } from "#lib/vouch/vouch";
import { vouchCommandMention } from "#lib/vouch/vouchCommand";

/** message component explaining the vouch system */
export function buildVouchInfo() {
	return new ContainerBuilder()
		.setAccentColor(colors.staffGreen.decimal)
		.addTextDisplayComponents((text) =>
			text.setContent(
				removeTabs(`
					## About vouches
					A vouch is a member's seal of approval for someone they've met up with in person. It means they met this person and had a positive experience.
				`),
			),
		)
		.addSeparatorComponents((separator) => separator)
		.addTextDisplayComponents((text) =>
			text.setContent(
				removeTabs(`
					### Vouching for someone
					After a meetup, use ${vouchCommandMention("add")}. New vouches stay hidden for ${VISIBILITY_DELAY_TEXT} before they show up publicly.

					See or remove the vouches you've given at any time with ${vouchCommandMention("list")}.

					### Checking someone's vouches
					Use ${vouchCommandMention("check")}, or right-click someone and choose **Apps > Check Vouches**.
				`),
			),
		);
}
