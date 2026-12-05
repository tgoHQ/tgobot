import {
	ButtonBuilder,
	ButtonStyle,
	ContainerBuilder,
	time,
	TimestampStyles,
	type User,
} from "discord.js";

import { colors } from "#config/colors";
import { getMetUsers, getOtherUserId } from "#lib/metUsers/metUsers";

/** message components listing who a user has met up with */
export async function buildMetUsersList(
	user: User,
	opts: { infoButton: boolean },
) {
	const meetups = await getMetUsers(user.id);

	const entries = meetups.length
		? meetups
				.map(
					(meetup) =>
						`- <@${getOtherUserId(meetup, user.id)}> · ${time(meetup.createdAt, TimestampStyles.ShortDate)}`,
				)
				.join("\n")
		: `Nobody has recorded meeting ${user} yet.`;

	const container = new ContainerBuilder()
		.setAccentColor(colors.staffGreen.decimal)
		.addTextDisplayComponents((text) =>
			text.setContent(
				`## ${user} has met ${meetups.length} ${meetups.length === 1 ? "person" : "people"} IRL`,
			),
		)
		.addSeparatorComponents((separator) => separator)
		.addTextDisplayComponents((text) => text.setContent(entries));

	if (!opts.infoButton) return [container];

	return [
		container
			.addSeparatorComponents((separator) => separator)
			.addActionRowComponents((row) =>
				row.addComponents(
					new ButtonBuilder()
						.setCustomId("met-users-info")
						.setLabel("What is this?")
						.setEmoji("ℹ️")
						.setStyle(ButtonStyle.Secondary),
				),
			),
	];
}
