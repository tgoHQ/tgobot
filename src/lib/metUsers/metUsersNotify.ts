import {
	ButtonBuilder,
	ButtonStyle,
	ContainerBuilder,
	MessageFlags,
	type User,
} from "discord.js";
import type { MetUser } from "#lib/metUsers/metUsers";
import { CHANNEL_BOTS, CHANNEL_MOD_CHAT } from "#lib/loadDiscordObjects";
import { colors } from "#util/colors";
import { Emoji } from "#util/emoji";

/** pings the member who was recorded as met, in the bots channel */
export async function sendMetUserPing(metUser: MetUser) {
	await (
		await CHANNEL_BOTS()
	).send({
		content: `Hi, <@${metUser.metUserId}>! <@${metUser.recorderId}> recorded that you two met IRL! It now shows on both of your Met IRL lists.\n-# Never met them? Let the mods know.`,
		allowedMentions: { users: [metUser.metUserId] },
	});
}

function buildMetUserSummary(metUser: MetUser) {
	return new ContainerBuilder().addTextDisplayComponents((text) =>
		text.setContent(
			`## New Met IRL record\n<@${metUser.recorderId}> recorded meeting <@${metUser.metUserId}> IRL`,
		),
	);
}

/** posts a new meetup to mod chat with a button to delete it */
export async function sendMetUserModMessage(metUser: MetUser) {
	await (
		await CHANNEL_MOD_CHAT()
	).send({
		components: [
			buildMetUserSummary(metUser)
				.setAccentColor(colors.staffGreen.decimal)
				.addActionRowComponents((row) =>
					row.addComponents(
						new ButtonBuilder()
							.setCustomId(`met-users-mod-delete:${metUser.id}`)
							.setLabel("Delete record")
							.setEmoji(Emoji.Delete)
							.setStyle(ButtonStyle.Danger),
					),
				),
		],
		flags: MessageFlags.IsComponentsV2,
		allowedMentions: {},
	});
}

/** mod chat message components for a meetup a moderator deleted */
export function buildDeletedMetUserModMessage(
	metUser: MetUser,
	moderator: User,
) {
	return [
		buildMetUserSummary(metUser)
			.setAccentColor(colors.red.decimal)
			.addTextDisplayComponents((text) =>
				text.setContent(`-# Deleted by ${moderator}`),
			),
	];
}
