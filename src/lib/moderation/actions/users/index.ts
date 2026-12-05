import { colors } from "#util/colors";
import { CHANNEL_MODLOG } from "#lib/loadDiscordObjects";
import { UserNote } from "#lib/moderation/userNotes";
import {
	type User,
	ButtonBuilder,
	ButtonStyle,
	ContainerBuilder,
	EmbedBuilder,
	MessageFlags,
} from "discord.js";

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
								.setURL(
									"https://docs.google.com/document/d/1q-EzLayHiIS-cDfmuWoJwnuKGfVc7d2sjX7_LEIuTMA/",
								),
							new ButtonBuilder()
								.setStyle(ButtonStyle.Link)
								.setLabel("Submit an appeal")
								.setURL("https://forms.gle/4jWKXXXjWPhp9GbW6"),
						),
					),
			],
			flags: MessageFlags.IsComponentsV2,
		});
	} catch {}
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
	return await (await CHANNEL_MODLOG()).send({ embeds: [embed] });
}
