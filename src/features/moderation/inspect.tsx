import { GuildMember, User, RESTJSONErrorCodes } from "discord.js";
import humanizeDuration from "humanize-duration";

import { fromJsx } from "#components/fromJsx";
import { Container } from "#components/ui/Container";
import { Section } from "#components/ui/Section";
import { Separator } from "#components/ui/Separator";
import { Text } from "#components/ui/Text";
import { Thumbnail } from "#components/ui/Thumbnail";
import { Emoji } from "#config/emoji";
import { getJoinAlertByUser } from "#features/moderation/joinAlert";
import { UserNote } from "#features/moderation/userNotes";
import { homeGuild } from "#util/discordObjects";
import { isDiscordApiError } from "#util/isDiscordApiError";
import { removeTabs } from "#util/removeTabs";

export async function userInspectComponents(user: User) {
	let member: GuildMember | undefined;

	try {
		member = await homeGuild.members.fetch(user.id);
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

	const isBanned = await homeGuild.bans.fetch(user.id).catch(() => null);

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

	return fromJsx(
		<Container accentColor={member?.displayColor ?? 0}>
			<Text>{`
				# <@${user.id}>
				-# ${user.username} · ${user.id}
				${timeout ? `\n${Emoji.Timeout} **Timed out for** \`${timeoutHumanized}\`**.**` : ""}${isBanned ? `\n${Emoji.Ban} **This user is banned.**` : ""}${!member && !isBanned ? `\n${Emoji.Warn} **User is not a member of this server.**` : ""}${joinAlertLine}
			`}</Text>
			<Separator spacing="large" />
			<Section accessory={<Thumbnail url={avatar} />}>
				<Text>{`
					## Details

					**Age on Join:** \`${ageOnJoinHumanized}\`
					**On Server For:** \`${durationAsMemberHumanized}\`
					**Avatar:** [View](${avatar}), [Google Lens](${googleLensUrl}), [Google Search](${googleClassicUrl}), [TinEye](${tinEyeUrl})
					### Roles
					${rolesSorted.map((role) => `<@&${role.id}>`).join(", ")}
					### Flags
					${flags.length ? flags.join(", ") : "None"}
				`}</Text>
			</Section>
			<Separator spacing="large" />
			<Text>{`
				## Notes

				${notesFormatted.join("")}
			`}</Text>
		</Container>,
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
