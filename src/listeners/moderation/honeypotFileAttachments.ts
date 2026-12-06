import { Events, Listener } from "@sapphire/framework";
import { Message } from "discord.js";

import { ban } from "#features/moderation/actions/users/ban";
import { homeGuild, roles } from "#util/discordObjects";

export class AttachmentHoneypotListener extends Listener {
	public constructor(
		context: Listener.LoaderContext,
		options: Listener.Options,
	) {
		super(context, {
			...options,
			event: Events.MessageCreate,
		});
	}

	public async run(message: Message) {
		if (message.author.bot) return;
		if (message.guild !== homeGuild) return;

		// only care about messages with a file attachment
		if (message.attachments.size === 0) return;

		if (!message.member) return;

		// if they already have the attachments role, they're trusted
		if (message.member.roles.cache.has(roles.attachments.id)) return;

		// delete the triggering message
		await message.delete();

		await ban({
			targetUser: message.author,
			author: message.client.user,
			reason: "Soliciting - Bad-Faith. Triggered by Steve Climber AutoMod.",
			deleteMessages: false,
		});
	}
}
