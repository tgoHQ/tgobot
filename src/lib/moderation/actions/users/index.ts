import {
	type User,
	ButtonBuilder,
	ButtonStyle,
	ContainerBuilder,
	EmbedBuilder,
	MessageFlags,
	RESTJSONErrorCodes,
} from "discord.js";

import { colors } from "#config/colors";
import { MODERATION_POLICY_URL } from "#config/links";
import { CHANNEL_MODLOG } from "#lib/loadDiscordObjects";
import { UserNote } from "#lib/moderation/userNotes";
import { isDiscordApiError } from "#util/isDiscordApiError";

type HandleUserModActionOpts = {
	/** the user who is being actioned */
	targetUser: User;
	/** the user who created the warning */
	author: User;
	/** the string of what the action is */
	string: string;
	/** the reason/content of the action */
	reason?: string;
};

/** to be run in every user mod action module. handles the common logic of DMs and logging */
export async function handleUserModAction(opts: HandleUserModActionOpts) {
	await dmTargetUser(opts);
	await logToUserNotes(opts);
	await postToModlog(opts);
}

async function dmTargetUser({
	targetUser,
	string,
	author,
	reason,
}: HandleUserModActionOpts) {
	try {
		await targetUser.send({
			components: [
				new ContainerBuilder()
					.setAccentColor(colors.staffGreen.decimal)
					.addTextDisplayComponents((text) =>
						text.setContent(
							"## Moderation action\nYou received a moderation action on **The Great Outdoors**.",
						),
					)
					.addSeparatorComponents((separator) => separator)
					.addTextDisplayComponents((text) =>
						text.setContent(
							`**Action**\n${string}\n\n**Reason**\n>>> ${reason ?? "No reason provided."}`,
						),
					)
					.addTextDisplayComponents((text) =>
						text.setContent(`-# Issued by ${author}`),
					)
					.addSeparatorComponents((separator) => separator)
					.addActionRowComponents((row) =>
						row.setComponents(
							new ButtonBuilder()
								.setStyle(ButtonStyle.Link)
								.setLabel("Moderation policies")
								.setURL(MODERATION_POLICY_URL),
							new ButtonBuilder()
								.setStyle(ButtonStyle.Link)
								.setLabel("Submit an appeal")
								.setURL("https://forms.gle/4jWKXXXjWPhp9GbW6"),
						),
					),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	} catch (error) {
		// the user has DMs closed
		if (
			!isDiscordApiError(error, RESTJSONErrorCodes.CannotSendMessagesToThisUser)
		)
			throw error;
	}
}

async function logToUserNotes({
	targetUser,
	string,
	reason,
	author,
}: HandleUserModActionOpts) {
	await UserNote.create({
		author,
		content: `${string}. ${reason ?? "No reason provided."}`,
		targetUser,
	});
}

async function postToModlog({
	targetUser,
	string,
	author,
	reason,
}: {
	targetUser: User;
	string: string;
	author: User;
	reason?: string;
}) {
	const embed = new EmbedBuilder()
		.setColor(colors.staffGreen.hex)
		.setDescription(string)
		.setAuthor({
			name: author.displayName,
			iconURL: author.displayAvatarURL(),
		})
		.addFields({ name: "Reason", value: reason ?? "No reason provided." })
		.setThumbnail(targetUser.displayAvatarURL())
		.setFooter({
			text: `${targetUser.displayName} - ${targetUser.username} - ${targetUser.id}`,
		});

	return postEmbed(embed);
}

async function postEmbed(embed: EmbedBuilder) {
	return (await CHANNEL_MODLOG()).send({ embeds: [embed] });
}
