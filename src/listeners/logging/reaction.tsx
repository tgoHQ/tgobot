import { Listener } from "@sapphire/framework";
import {
	Events,
	MessageFlags,
	type MessageReaction,
	type PartialMessageReaction,
	type PartialUser,
	type User,
} from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { ButtonLink } from "#components/ui/Button";
import { ButtonRow } from "#components/ui/ButtonRow";
import { Container } from "#components/ui/Container";
import { Section } from "#components/ui/Section";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";
import { Thumbnail } from "#components/ui/Thumbnail";
import { colors } from "#config/colors";
import { env } from "#env";
import { channels } from "#lib/discordObjects";

/**
 * Reactions on messages that predate the current session arrive partial, so both
 * the reaction and the user have to be filled in before anything can be logged.
 * Returns null when the message is gone or otherwise can't be resolved.
 */
async function resolveReaction(
	reaction: MessageReaction | PartialMessageReaction,
	user: User | PartialUser,
) {
	try {
		const fullReaction = reaction.partial ? await reaction.fetch() : reaction;
		const fullUser = user.partial ? await user.fetch() : user;
		const message = fullReaction.message.partial
			? await fullReaction.message.fetch()
			: fullReaction.message;

		if (message.guild?.id !== env.GUILD_ID) return null; //if reaction is not from main guild, ignore
		if (fullUser.bot) return null; //if the reactor is a bot, ignore
		if (message.channel === channels.log) return null; //don't log reactions on the log channel itself

		return { reaction: fullReaction, user: fullUser, message };
	} catch {
		//message was deleted, or is otherwise unfetchable
		return null;
	}
}

export class MessageReactionAddListener extends Listener {
	public constructor(
		context: Listener.LoaderContext,
		options: Listener.Options,
	) {
		super(context, {
			...options,
			name: "messageReactionAddLogger",
			event: Events.MessageReactionAdd,
		});
	}

	public async run(
		reaction: MessageReaction | PartialMessageReaction,
		user: User | PartialUser,
	) {
		const resolved = await resolveReaction(reaction, user);
		if (!resolved) return;

		await channels.log.send({
			components: fromJsx(
				<Container accentColor={colors.tgoGreen.decimal}>
					<Section
						accessory={<Thumbnail url={resolved.user.displayAvatarURL()} />}
					>
						<Text>{`
							## Reaction Added
							${resolved.user} reacted with ${resolved.reaction.emoji} to a message by ${resolved.message.author} in ${resolved.message.channel}
						`}</Text>
					</Section>
					<Separator />
					<Text>{`
						### Content
						${resolved.message.content.slice(0, 1024) || "Message did not contain text (embed or media)."}
					`}</Text>
					<ButtonRow>
						<ButtonLink label="Jump to message" url={resolved.message.url} />
					</ButtonRow>
				</Container>,
			),
			flags: [MessageFlags.IsComponentsV2],
			allowedMentions: {},
		});
	}
}

export class MessageReactionRemoveListener extends Listener {
	public constructor(
		context: Listener.LoaderContext,
		options: Listener.Options,
	) {
		super(context, {
			...options,
			name: "messageReactionRemoveLogger",
			event: Events.MessageReactionRemove,
		});
	}

	public async run(
		reaction: MessageReaction | PartialMessageReaction,
		user: User | PartialUser,
	) {
		const resolved = await resolveReaction(reaction, user);
		if (!resolved) return;

		await channels.log.send({
			components: fromJsx(
				<Container accentColor={colors.destructive.decimal}>
					<Section
						accessory={<Thumbnail url={resolved.user.displayAvatarURL()} />}
					>
						<Text>{`
							## Reaction Removed
							${resolved.user} removed their ${resolved.reaction.emoji} reaction from a message by ${resolved.message.author} in ${resolved.message.channel}
						`}</Text>
					</Section>
					<Separator />
					<Text>{`
						### Content
						${resolved.message.content.slice(0, 1024) || "Message did not contain text (embed or media)."}
					`}</Text>
					<ButtonRow>
						<ButtonLink label="Jump to message" url={resolved.message.url} />
					</ButtonRow>
				</Container>,
			),
			flags: [MessageFlags.IsComponentsV2],
			allowedMentions: {},
		});
	}
}
