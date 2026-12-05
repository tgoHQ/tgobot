import {
	GuildMember,
	User,
	ContainerBuilder,
	SectionBuilder,
	SeparatorBuilder,
	SeparatorSpacingSize,
	TextDisplayBuilder,
	ThumbnailBuilder,
	RESTJSONErrorCodes,
} from "discord.js";
import humanizeDuration from "humanize-duration";

import { Emoji } from "#config/emoji";
import { GUILD } from "#lib/loadDiscordObjects";
import { getJoinAlertByUser } from "#lib/moderation/joinAlert";
import { UserNote } from "#lib/moderation/userNotes";
import { isDiscordApiError } from "#util/isDiscordApiError";
import { removeTabs } from "#util/removeTabs";

export async function userInspectComponent(user: User) {
	const guild = await GUILD();

	let member: GuildMember | undefined;

	try {
		member = await guild.members.fetch(user.id);
	} catch (error) {
		// the user isn't a guild member
		if (!isDiscordApiError(error, RESTJSONErrorCodes.UnknownMember))
			throw error;
	}

	const memberAge = member ? getMemberAge(member) : null;

	const durationAsMemberHumanized = memberAge
		? humanizeDuration(memberAge.durationAsMember, {
				largest: 1,
				maxDecimalPoints: 1,
			})
		: "Unknown";
	const ageOnJoinHumanized = memberAge
		? humanizeDuration(memberAge.ageOnJoin, { largest: 1, maxDecimalPoints: 1 })
		: "Unknown";

	const avatar = user.displayAvatarURL({
		size: 4096,
	});
	const avatarEncoded = encodeURIComponent(avatar);
	const googleLensUrl = `https://lens.google.com/uploadbyurl?url=${avatarEncoded}&client=app`;
	const googleClassicUrl = `https://www.google.com/searchbyimage?client=app&image_url=${avatarEncoded}`;
	const tinEyeUrl = `https://tineye.com/search?url=${avatarEncoded}`;

	// remove last entry because it's always @everyone
	const roles = member?.roles.cache.map((role) => role).slice(0, -1) ?? [];
	const rolesSorted = roles.toSorted((a, b) => b.position - a.position);

	const userFlags = user.flags?.toArray() ?? [];
	const memberFlags = member?.flags.toArray() ?? [];

	const flags = [...userFlags, ...memberFlags];

	const timeout = member ? getMemberTimeoutDuration(member) : null;
	const timeoutHumanized = timeout
		? humanizeDuration(timeout, { largest: 2, maxDecimalPoints: 0 })
		: null;

	const isBanned = await guild.bans.fetch(user.id).catch(() => null);

	const joinAlert = await getJoinAlertByUser(user.id);
	const joinAlertLine = joinAlert
		? `\n${Emoji.Warn} **Join alert set** by <@${joinAlert.authorId}> on <t:${Math.round(joinAlert.createdAt.getTime() / 1000)}:D>.${joinAlert.reason ? ` \`${joinAlert.reason}\`` : ""}`
		: "";

	const notes = await UserNote.getByUser(user.id);
	const notesSorted = notes.toSorted(
		(a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
	);
	const notesFormatted = notesSorted.map((note) =>
		removeTabs(`
			> ${note.content}
			-# <@${note.authorId}> on <t:${Math.round(note.createdAt.getTime() / 1000)}:D> · \`${note.id}\`
		`),
	);

	return new ContainerBuilder()
		.setAccentColor(member?.displayColor ?? 0)
		.addTextDisplayComponents(
			new TextDisplayBuilder().setContent(
				removeTabs(
					`
						# <@${user.id}>
						-# ${user.username} · ${user.id}
						${timeout ? `\n${Emoji.Timeout} **Timed out for** \`${timeoutHumanized}\`**.**` : ""}${isBanned ? `\n${Emoji.Ban} **This user is banned.**` : ""}${!member && !isBanned ? `\n${Emoji.Warn} **User is not a member of this server.**` : ""}${joinAlertLine}
					`,
				),
			),
		)
		.addSeparatorComponents(
			new SeparatorBuilder().setSpacing(SeparatorSpacingSize.Large),
		)
		.addSectionComponents(
			new SectionBuilder()
				.addTextDisplayComponents(
					new TextDisplayBuilder().setContent(
						removeTabs(
							`
								## Details

								**Age on Join:** \`${ageOnJoinHumanized}\`
								**On Server For:** \`${durationAsMemberHumanized}\`
								**Avatar:** [View](${avatar}), [Google Lens](${googleLensUrl}), [Google Search](${googleClassicUrl}), [TinEye](${tinEyeUrl})
								### Roles
								${rolesSorted.map((role) => `<@&${role.id}>`).join(", ")}
								### Flags
								${flags.length ? flags.join(", ") : "None"}
							`,
						),
					),
				)
				.setThumbnailAccessory(new ThumbnailBuilder().setURL(avatar)),
		)
		.addSeparatorComponents(
			new SeparatorBuilder().setSpacing(SeparatorSpacingSize.Large),
		)
		.addTextDisplayComponents(
			new TextDisplayBuilder().setContent(
				removeTabs(
					`
						## Notes
				
						${notesFormatted.join("")}
					`,
				),
			),
		);
}

function getMemberAge(member: GuildMember) {
	const joinedAt = member.joinedTimestamp;
	const createdAt = member.user.createdTimestamp;

	if (!joinedAt) return null;

	return {
		ageOnJoin: createdAt - joinedAt,
		durationAsMember: joinedAt - Date.now(),
	};
}

function getMemberTimeoutDuration(member: GuildMember) {
	if (!member.isCommunicationDisabled()) return null;

	return member.communicationDisabledUntilTimestamp - Date.now();
}
