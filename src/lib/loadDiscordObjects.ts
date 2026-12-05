import { container } from "@sapphire/framework";
import { type Channel, type ForumChannel, ChannelType } from "discord.js";

import { env } from "#env";

export async function GUILD() {
	return container.client.guilds.fetch(env.GUILD_ID);
}

// ROLES //
async function fetchRole(id: string) {
	const role = await (await GUILD()).roles.fetch(id);
	if (!role) throw new Error(`Role ${id} not found`);
	return role;
}
export async function ROLE_BOT() {
	return fetchRole(env.ROLE_BOT_ID);
}
export async function ROLE_VCPING() {
	return fetchRole(env.ROLE_VCPING_ID);
}
export async function ROLE_INTRODUCED() {
	return fetchRole(env.ROLE_INTRODUCED_ID);
}
export async function ROLE_BOOSTER_BASE() {
	return fetchRole(env.ROLE_BOOSTER_BASE_ID);
}
export async function ROLE_BOOSTER_COSMETIC() {
	return fetchRole(env.ROLE_BOOSTER_COSMETIC_ID);
}
export async function ROLE_PATRON_BASE() {
	return fetchRole(env.ROLE_PATRON_BASE_ID);
}
export async function ROLE_PATRON_COSMETIC() {
	return fetchRole(env.ROLE_PATRON_COSMETIC_ID);
}
export async function ROLE_LEAVING_ALERT_ID() {
	return fetchRole(env.ROLE_LEAVING_ALERT_ID);
}
export async function ROLE_HONEYPOT_ID() {
	return fetchRole(env.ROLE_HONEYPOT_ID);
}
export async function ROLE_ATTACHMENTS() {
	return fetchRole(env.ROLE_ATTACHMENTS_ID);
}
export async function ROLE_PERKS() {
	return fetchRole(env.ROLE_PERKS_ID);
}
export async function ROLE_EXPERT() {
	return fetchRole(env.ROLE_EXPERT_ID);
}
export async function ROLE_MODERATOR_BASE() {
	return fetchRole(env.ROLE_MODERATOR_BASE_ID);
}
export async function ROLE_MODERATOR_COSMETIC() {
	return fetchRole(env.ROLE_MODERATOR_COSMETIC_ID);
}

// CHANNELS //
function isChannelOfType<T extends ChannelType>(
	channel: Channel,
	type: T,
): channel is Extract<Channel, { type: T }> {
	return channel.type === type;
}

async function fetchChannel<T extends ChannelType>(id: string, type: T) {
	const channel = await container.client.channels.fetch(id);
	if (!channel) throw new Error(`Channel ${id} not found`);
	if (!isChannelOfType(channel, type))
		throw new Error(`Channel ${id} is not of type ${type}`);
	return channel;
}

export async function CHANNEL_INTRODUCTIONS() {
	return fetchChannel<ChannelType.GuildText>(
		env.CHANNEL_INTRODUCTIONS_ID,
		ChannelType.GuildText,
	);
}
export async function CHANNEL_ALERT() {
	return fetchChannel(env.CHANNEL_ALERT_ID, ChannelType.GuildText);
}
export async function CHANNEL_LOG() {
	return fetchChannel(env.CHANNEL_LOG_ID, ChannelType.GuildText);
}
export async function CHANNEL_MODLOG() {
	return fetchChannel(env.CHANNEL_MODLOG_ID, ChannelType.GuildAnnouncement);
}
export async function CHANNEL_MOD_CHAT() {
	return fetchChannel(env.CHANNEL_MOD_CHAT_ID, ChannelType.GuildText);
}
export async function CHANNEL_INFO() {
	return fetchChannel(env.CHANNEL_INFO_ID, ChannelType.GuildText);
}
export async function CHANNEL_MEETUPS() {
	return fetchChannel(env.CHANNEL_MEETUPS_ID, ChannelType.GuildForum);
}
export async function CHANNEL_PHOTOS() {
	return fetchChannel(env.CHANNEL_PHOTOS_ID, ChannelType.GuildForum);
}
export async function CHANNEL_NATURE() {
	return fetchChannel(env.CHANNEL_NATURE_ID, ChannelType.GuildText);
}
export async function CHANNEL_TRIP_REPORTS() {
	return fetchChannel(env.CHANNEL_TRIP_REPORTS_ID, ChannelType.GuildForum);
}
export async function CHANNEL_TOWN_HALL() {
	return fetchChannel(env.CHANNEL_TOWN_HALL_ID, ChannelType.GuildAnnouncement);
}
export async function CHANNEL_BOTS() {
	return fetchChannel(env.CHANNEL_BOTS_ID, ChannelType.GuildText);
}

export async function CHANNEL_CAMPING() {
	return fetchChannel(env.CHANNEL_CAMPING_ID, ChannelType.GuildText);
}
export async function CHANNEL_HIKING() {
	return fetchChannel(env.CHANNEL_HIKING_ID, ChannelType.GuildText);
}
export async function CHANNEL_ON_THE_WATER() {
	return fetchChannel(env.CHANNEL_ON_THE_WATER_ID, ChannelType.GuildText);
}
export async function CHANNEL_WINTER_SPORTS() {
	return fetchChannel(env.CHANNEL_WINTER_SPORTS_ID, ChannelType.GuildText);
}
export async function CHANNEL_CLIMBING() {
	return fetchChannel(env.CHANNEL_CLIMBING_ID, ChannelType.GuildText);
}
export async function CHANNEL_BIKING() {
	return fetchChannel(env.CHANNEL_BIKING_ID, ChannelType.GuildText);
}
export async function CHANNEL_ALPINE() {
	return fetchChannel(env.CHANNEL_ALPINE_ID, ChannelType.GuildText);
}

// FORUM CHANNEL TAGS //
async function fetchTag(channel: ForumChannel, id: string) {
	const tag = channel.availableTags.find(
		(availableTag) => availableTag.id === id,
	);

	if (!tag) throw new Error(`Tag ${id} not found`);

	return tag;
}
export async function TAG_PHOTO_OF_THE_WEEK() {
	return fetchTag(await CHANNEL_PHOTOS(), env.TAG_PHOTO_OF_THE_WEEK_ID);
}
