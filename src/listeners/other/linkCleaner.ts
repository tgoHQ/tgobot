import { Events, Listener } from "@sapphire/framework";
import { Message } from "discord.js";

import { cleanLink } from "#features/link-cleaner/cleanLink";

export class LinkListener extends Listener {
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

		const linkRe = /https?:\/\/\S+\.\S+/g;

		const matches = message.content.match(linkRe);

		if (matches) {
			for (const match of matches) {
				const result = await cleanLink(new URL(match));

				const isLonger =
					result.outputUrl.href.length > result.inputUrl.href.length;

				if (result.modified && !isLonger) {
					const reply = await message.reply({
						allowedMentions: { repliedUser: false },
						content: `### 🧼 Cleaned your link!\n${result.outputUrl.toString()}`,
					});

					await reply.suppressEmbeds();
				}
			}
		}
	}
}
