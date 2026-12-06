//automatically publish all messages sent in a given array of announcement channels

import { Events, Listener } from "@sapphire/framework";
import type { Message, NewsChannel, Channel } from "discord.js";

import { channels } from "#util/discordObjects";

export class AutoPublishListener extends Listener {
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
		const announcementChannels: Channel[] = [
			// type the array as any kind of channel to make TS happy when doing the .inclues() below
			channels.modlog,
			channels.townHall,
		] satisfies NewsChannel[]; //make sure we only put announcement channels here

		if (announcementChannels.includes(message.channel))
			await message.crosspost();
	}
}
