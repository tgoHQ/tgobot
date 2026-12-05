import {
	ContainerBuilder,
	MessageFlags,
	time,
	TimestampStyles,
} from "discord.js";

import { colors } from "#config/colors";
import { CHANNEL_BOTS, CHANNEL_MOD_CHAT } from "#lib/loadDiscordObjects";
import type { MetUser } from "#lib/metUsers/metUsers";

/** pings the member who was recorded as met, in the bots channel */
export async function sendMetUserPing(metUser: MetUser) {
	await (
		await CHANNEL_BOTS()
	).send({
		content: `Hi, <@${metUser.metUserId}>! <@${metUser.recorderId}> recorded that you two met IRL! It now shows on both of your Met IRL lists.\n-# Never met them? Let the mods know.`,
		allowedMentions: { users: [metUser.metUserId] },
	});
}

/** posts a new meetup to mod chat */
export async function sendMetUserModMessage(metUser: MetUser) {
	await (
		await CHANNEL_MOD_CHAT()
	).send({
		components: [
			new ContainerBuilder()
				.setAccentColor(colors.staffGreen.decimal)
				.addTextDisplayComponents((text) =>
					text.setContent(
						`## New Met IRL record\n<@${metUser.recorderId}> recorded meeting <@${metUser.metUserId}> IRL\n-# ID \`${metUser.id}\` · ${time(metUser.createdAt, TimestampStyles.LongDateShortTime)}`,
					),
				),
		],
		flags: MessageFlags.IsComponentsV2,
		allowedMentions: {},
	});
}
