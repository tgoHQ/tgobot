import { Events, Listener } from "@sapphire/framework";
import type { Client } from "discord.js";

import { syncInfoMessages } from "#features/info-channel/syncInfoMessages";
import { setRotatingPresence } from "#features/rotatePresence";

export class ReadyListener extends Listener {
	public constructor(
		context: Listener.LoaderContext,
		options: Listener.Options,
	) {
		super(context, {
			...options,
			once: true,
			event: Events.ClientReady,
		});
	}

	public async run(client: Client<true>) {
		client.logger.info(`Logged in as ${client.user.displayName}`);

		setRotatingPresence();
		await syncInfoMessages();
	}
}
