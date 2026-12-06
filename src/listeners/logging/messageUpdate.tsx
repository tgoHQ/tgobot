import { Listener } from "@sapphire/framework";
import { Message, MessageFlags } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Text } from "#components/ui/Text";
import { colors } from "#config/colors";
import { env } from "#env";
import { channels } from "#lib/discordObjects";

export class MessageUpdateListener extends Listener {
	public async run(oldMessage: Message, newMessage: Message) {
		//todo handle partials here by refetching the message. this will allow for logging of older message that are uncached

		if (newMessage.guild?.id != env.GUILD_ID) return; //if message edited is not from main guild, return
		if (newMessage.author?.bot) return; //if message edited is from a bot, return

		if (oldMessage.content === newMessage.content) return; //if text content of message hasn't changed, return
		if (!oldMessage.content || !newMessage.content) return; //if messages don't have content, return

		await channels.log.send({
			components: fromJsx(
				<Container accentColor={colors.blue.decimal}>
					<Text>{`
						## [Message Edited](${newMessage.url})
						Message edited by ${newMessage.author} in ${newMessage.channel}.
						### Before
						${oldMessage.content}
						### After
						${newMessage.content}
					`}</Text>
				</Container>,
			),
			flags: [MessageFlags.IsComponentsV2],
			allowedMentions: {},
		});
	}
}
