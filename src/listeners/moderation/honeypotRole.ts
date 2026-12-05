import { Listener, Events } from "@sapphire/framework";
import { GuildMember } from "discord.js";

import { channels, roles } from "#lib/discordObjects";

export class HoneypotListener extends Listener {
	public constructor(
		context: Listener.LoaderContext,
		options: Listener.Options,
	) {
		super(context, {
			...options,
			event: Events.GuildMemberUpdate,
		});
	}

	public async run(oldMember: GuildMember, newMember: GuildMember) {
		//if newMember doesn't have the honeypot role, return
		if (!newMember.roles.cache.has(roles.honeypot.id)) return;

		//if oldMember already had the honeypot role, return
		if (oldMember.roles.cache.has(roles.honeypot.id)) return;

		await channels.alert.send(`${newMember} has selected the honeypot role.`);
	}
}
