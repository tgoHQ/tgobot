import {
	ButtonBuilder,
	ButtonStyle,
	ContainerBuilder,
	MessageFlags,
	type User,
} from "discord.js";
import type { vouches } from "#db/schema";
import { CHANNEL_MOD_CHAT } from "#lib/loadDiscordObjects";
import { colors } from "#util/colors";

type Vouch = typeof vouches.$inferSelect;

function buildVouchSummary(heading: string, vouch: Vouch) {
	return new ContainerBuilder().addTextDisplayComponents((text) =>
		text.setContent(
			`## ${heading}\n<@${vouch.authorId}> vouched for <@${vouch.userId}>\n${vouch.comment ? `>>> ${vouch.comment}` : "-# No comment"}`,
		),
	);
}

/** posts a new vouch to mod chat with a button to delete it */
export async function sendVouchModMessage(vouch: Vouch) {
	await (
		await CHANNEL_MOD_CHAT()
	).send({
		components: [
			buildVouchSummary("New vouch", vouch)
				.setAccentColor(colors.staffGreen.decimal)
				.addActionRowComponents((row) =>
					row.addComponents(
						new ButtonBuilder()
							.setCustomId(`vouch-mod-delete:${vouch.id}`)
							.setLabel("Delete vouch")
							.setStyle(ButtonStyle.Danger),
					),
				),
		],
		flags: MessageFlags.IsComponentsV2,
		allowedMentions: {},
	});
}

/** mod chat message components for a vouch a moderator deleted */
export function buildDeletedVouchModMessage(vouch: Vouch, moderator: User) {
	return [
		buildVouchSummary("New vouch", vouch)
			.setAccentColor(colors.red.decimal)
			.addTextDisplayComponents((text) =>
				text.setContent(`-# Deleted by ${moderator}`),
			),
	];
}

/** posts to mod chat that an author removed their own vouch */
export async function sendVouchRemovedModMessage(vouch: Vouch) {
	await (
		await CHANNEL_MOD_CHAT()
	).send({
		components: [
			buildVouchSummary("Vouch removed by its author", vouch).setAccentColor(
				colors.red.decimal,
			),
		],
		flags: MessageFlags.IsComponentsV2,
		allowedMentions: {},
	});
}
