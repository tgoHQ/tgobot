import { container } from "@sapphire/framework";
import {
	type Channel,
	type ForumChannel,
	ChannelType,
	type Role,
} from "discord.js";

import { env } from "#env";

export const GUILD = async () =>
	await container.client.guilds.fetch(env.GUILD_ID);

// ROLES //
async function fetchRole(id: string) {
	const role = (await GUILD()).roles.fetch(id);
	if (role === null) {
		throw new Error("Role not found");
	}
	return role as Promise<Role>;
}
export const ROLE_BOT = async () => await fetchRole(env.ROLE_BOT_ID);
export const ROLE_VCPING = async () => await fetchRole(env.ROLE_VCPING_ID);
export const ROLE_INTRODUCED = async () =>
	await fetchRole(env.ROLE_INTRODUCED_ID);
export const ROLE_BOOSTER_BASE = async () =>
	await fetchRole(env.ROLE_BOOSTER_BASE_ID);
export const ROLE_BOOSTER_COSMETIC = async () =>
	await fetchRole(env.ROLE_BOOSTER_COSMETIC_ID);
export const ROLE_PATRON_BASE = async () =>
	await fetchRole(env.ROLE_PATRON_BASE_ID);
export const ROLE_PATRON_COSMETIC = async () =>
	await fetchRole(env.ROLE_PATRON_COSMETIC_ID);
export const ROLE_LEAVING_ALERT_ID = async () =>
	await fetchRole(env.ROLE_LEAVING_ALERT_ID);
export const ROLE_HONEYPOT_ID = async () =>
	await fetchRole(env.ROLE_HONEYPOT_ID);
export const ROLE_ATTACHMENTS = async () =>
	await fetchRole(env.ROLE_ATTACHMENTS_ID);
export const ROLE_PERKS = async () => await fetchRole(env.ROLE_PERKS_ID);
export const ROLE_EXPERT = async () => await fetchRole(env.ROLE_EXPERT_ID);
export const ROLE_MODERATOR_BASE = async () =>
	await fetchRole(env.ROLE_MODERATOR_BASE_ID);
export const ROLE_MODERATOR_COSMETIC = async () =>
	await fetchRole(env.ROLE_MODERATOR_COSMETIC_ID);

// CHANNELS //
async function fetchChannel<T extends ChannelType>(
	id: string,
	type: T,
): Promise<Channel & { type: T }> {
	const channel = await container.client.channels.fetch(id);
	if (!channel) throw new Error(`Channel ${id} not found`);
	if (channel.type !== type)
		throw new Error(`Channel ${id} is not of type ${type}`);
	return channel as Channel & { type: T };
}

export const CHANNEL_INTRODUCTIONS = async () =>
	await fetchChannel<ChannelType.GuildText>(
		env.CHANNEL_INTRODUCTIONS_ID,
		ChannelType.GuildText,
	);
export const CHANNEL_ALERT = async () =>
	await fetchChannel(env.CHANNEL_ALERT_ID, ChannelType.GuildText);
export const CHANNEL_LOG = async () =>
	await fetchChannel(env.CHANNEL_LOG_ID, ChannelType.GuildText);
export const CHANNEL_MODLOG = async () =>
	await fetchChannel(env.CHANNEL_MODLOG_ID, ChannelType.GuildAnnouncement);
export const CHANNEL_MOD_CHAT = async () =>
	await fetchChannel(env.CHANNEL_MOD_CHAT_ID, ChannelType.GuildText);
export const CHANNEL_INFO = async () =>
	await fetchChannel(env.CHANNEL_INFO_ID, ChannelType.GuildText);
export const CHANNEL_MEETUPS = async () =>
	await fetchChannel(env.CHANNEL_MEETUPS_ID, ChannelType.GuildForum);
export const CHANNEL_PHOTOS = async () =>
	await fetchChannel(env.CHANNEL_PHOTOS_ID, ChannelType.GuildForum);
export const CHANNEL_NATURE = async () =>
	await fetchChannel(env.CHANNEL_NATURE_ID, ChannelType.GuildText);
export const CHANNEL_TRIP_REPORTS = async () =>
	await fetchChannel(env.CHANNEL_TRIP_REPORTS_ID, ChannelType.GuildForum);
export const CHANNEL_TOWN_HALL = async () =>
	await fetchChannel(env.CHANNEL_TOWN_HALL_ID, ChannelType.GuildAnnouncement);
export const CHANNEL_BOTS = async () =>
	await fetchChannel(env.CHANNEL_BOTS_ID, ChannelType.GuildText);

export const CHANNEL_CAMPING = async () =>
	await fetchChannel(env.CHANNEL_CAMPING_ID, ChannelType.GuildText);
export const CHANNEL_HIKING = async () =>
	await fetchChannel(env.CHANNEL_HIKING_ID, ChannelType.GuildText);
export const CHANNEL_ON_THE_WATER = async () =>
	await fetchChannel(env.CHANNEL_ON_THE_WATER_ID, ChannelType.GuildText);
export const CHANNEL_WINTER_SPORTS = async () =>
	await fetchChannel(env.CHANNEL_WINTER_SPORTS_ID, ChannelType.GuildText);
export const CHANNEL_CLIMBING = async () =>
	await fetchChannel(env.CHANNEL_CLIMBING_ID, ChannelType.GuildText);
export const CHANNEL_BIKING = async () =>
	await fetchChannel(env.CHANNEL_BIKING_ID, ChannelType.GuildText);
export const CHANNEL_ALPINE = async () =>
	await fetchChannel(env.CHANNEL_ALPINE_ID, ChannelType.GuildText);

// FORUM CHANNEL TAGS //
async function fetchTag(channel: ForumChannel, id: string) {
	const tag = channel.availableTags.find((tag) => tag.id === id);

	if (!tag) throw new Error(`Tag ${id} not found`);

	return tag;
}
export const TAG_PHOTO_OF_THE_WEEK = async () =>
	await fetchTag(await CHANNEL_PHOTOS(), env.TAG_PHOTO_OF_THE_WEEK_ID);
