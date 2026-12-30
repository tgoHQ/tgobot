import { Events, Listener } from "@sapphire/framework";
import { Message } from "discord.js";

import { moderateSolicitation } from "#features/moderation/solicitation/moderateSolicitation";
import { homeGuild, roles } from "#util/discordObjects";

export class SolicitationListener extends Listener {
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
		if (!message.content) return;

		if (!message.member) return;
		if (message.member.roles.cache.has(roles.verified.id)) return;

		// the attachment honeypot bans for these
		if (
			message.attachments.size > 0 &&
			!message.member.roles.cache.has(roles.attachments.id)
		)
			return;

		await moderateSolicitation(message);
	}
}
