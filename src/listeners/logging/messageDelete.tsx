import { extname } from "node:path";

import { Listener } from "@sapphire/framework";
import { Message, MessageFlags, type PartialMessage } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { ButtonLink } from "#components/ui/Button";
import { ButtonRow } from "#components/ui/ButtonRow";
import { Container } from "#components/ui/Container";
import { MediaGallery } from "#components/ui/MediaGallery";
import { Section } from "#components/ui/Section";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";
import { Thumbnail } from "#components/ui/Thumbnail";
import { colors } from "#config/colors";
import { channels, homeGuild } from "#lib/discordObjects";

export class MessageDeleteListener extends Listener {
	public async run(message: Message | PartialMessage) {
		if (message.partial) return; //todo handle partials here by refetching the message. this will allow for logging of older message that are uncached
		if (!message.guild || message.guild !== homeGuild) return; //if message deleted is not from main guild, return

		if (message.channel === channels.log) return; //if message deleted is from the log channel, return

		//deleted attachments get purged from the cdn, so re-upload them to keep them viewable in the log
		const images = message.attachments
			.filter((attachment) => attachment.contentType?.startsWith("image/"))
			.map((attachment, id) => ({
				attachment: attachment.url,
				name: `image-${id}${extname(attachment.name)}`,
				spoiler: attachment.spoiler,
			}));

		//text displays cap at 4000 chars total, so leave room for the surrounding text
		await channels.log.send({
			components: fromJsx(
				<Container accentColor={colors.destructive.decimal}>
					<Section
						accessory={<Thumbnail url={message.author.displayAvatarURL()} />}
					>
						<Text>{`
							## Message Deleted
							By ${message.author} in ${message.channel}
						`}</Text>
						<Text>{`-# Posted <t:${Math.round(message.createdTimestamp / 1000)}:F>`}</Text>
					</Section>
					<Separator />
					<Text>{`
						### Content
						${message.content.slice(0, 3500) || "Message did not contain text (embed or media)."}
					`}</Text>
					<ButtonRow>
						<ButtonLink label="Jump to message" url={message.url} />
					</ButtonRow>
					{images.length > 0 && (
						<MediaGallery
							items={images.map((image) => ({
								url: `attachment://${image.name}`,
								spoiler: image.spoiler,
							}))}
						/>
					)}
				</Container>,
			),
			files: images.map(({ attachment, name }) => ({ attachment, name })),
			flags: [MessageFlags.IsComponentsV2],
			allowedMentions: {},
		});
	}
}
