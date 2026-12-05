import {
	type Channel,
	ChannelType,
	type Client,
	type Guild,
	type GuildForumTag,
	type Role,
} from "discord.js";

import { channelIds, guildIds, roleIds, tagIds } from "#config/discordObjects";
import { env } from "#env";

type ChannelOfType<Type> = Extract<Channel, { type: Type }>;

// populated by resolveDiscordObjects when the client is ready
export let homeGuild: Guild;
export let roles: Record<keyof typeof roleIds, Role>;
export let channels: {
	[Name in keyof typeof channelIds]: ChannelOfType<
		(typeof channelIds)[Name]["type"]
	>;
};
export let tags: Record<keyof typeof tagIds, GuildForumTag>;

function serverFor(guildId: string) {
	if (guildId === guildIds.prod) return "prod";
	if (guildId === guildIds.dev) return "dev";
	throw new Error(
		`guild ${guildId} has no IDs in src/config/discordObjects.ts`,
	);
}

/** looks up every configured role, channel, and tag, throwing if one is missing or the wrong type */
export function resolveDiscordObjects(client: Client<true>) {
	const server = serverFor(env.GUILD_ID);

	const resolvedGuild = client.guilds.cache.get(env.GUILD_ID);
	if (!resolvedGuild) throw new Error(`guild ${env.GUILD_ID} not found`);
	homeGuild = resolvedGuild;

	// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- Object.fromEntries loses the keys; every role is found or throws
	roles = Object.fromEntries(
		Object.entries(roleIds).map(([name, ids]) => {
			const role = homeGuild.roles.cache.get(ids[server]);
			if (!role) throw new Error(`role ${name} not found`);
			return [name, role];
		}),
	) as typeof roles;

	// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- Object.fromEntries loses the keys and types; every channel is found and type-checked or throws
	channels = Object.fromEntries(
		Object.entries(channelIds).map(([name, spec]) => {
			const channel = homeGuild.channels.cache.get(spec[server]);
			if (!channel) throw new Error(`channel ${name} not found`);
			if (channel.type !== spec.type)
				throw new Error(
					`channel ${name} is ${ChannelType[channel.type]}, expected ${ChannelType[spec.type]}`,
				);
			return [name, channel];
		}),
	) as typeof channels;

	// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- Object.fromEntries loses the keys; every tag is found or throws
	tags = Object.fromEntries(
		Object.entries(tagIds).map(([name, spec]) => {
			const tag = channels[spec.forum].availableTags.find(
				(availableTag) => availableTag.id === spec[server],
			);
			if (!tag) throw new Error(`tag ${name} not found`);
			return [name, tag];
		}),
	) as typeof tags;
}
