import { Listener, Events } from "@sapphire/framework";
import { GuildMember, MessageFlags } from "discord.js";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Section } from "#components/ui/Section";
import { Text } from "#components/ui/Text";
import { Thumbnail } from "#components/ui/Thumbnail";
import { colors } from "#config/colors";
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

		await channels.alert.send({
			components: fromJsx(
				<Container accentColor={colors.yellow.decimal}>
					<Section
						accessory={<Thumbnail url={newMember.user.displayAvatarURL()} />}
					>
						<Text>{`
							## Honeypot Role
							${newMember} has selected the honeypot role.
						`}</Text>
						<Text>-# ID {newMember.id}</Text>
					</Section>
				</Container>,
			),
			flags: MessageFlags.IsComponentsV2,
		});
	}
}
