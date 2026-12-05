import { Events, Listener } from "@sapphire/framework";
import { Client } from "discord.js";

import { syncInfoMessages } from "#lib/infoChannel/syncInfoMessages";
import { setRotatingPresence } from "#lib/rotatePresence";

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

	public async run(client: Client) {
		client.logger.info(`Logged in as ${client.user?.displayName}`);

		setRotatingPresence();
		await syncInfoMessages();
	}
}
