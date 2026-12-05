import { colors } from "#config/colors";
import { MODERATION_POLICY_URL, SERVER_INVITE_URL } from "#config/links";
import { Emoji } from "#config/emoji";
import {
	ROLE_BOOSTER_COSMETIC,
	ROLE_EXPERT,
	ROLE_MODERATOR_BASE,
	ROLE_PATRON_COSMETIC,
} from "#lib/loadDiscordObjects";

import { InfoSection } from "#/lib/infoChannel/InfoSection";

/** the info channel contents, one container per message */
export async function getInfoChannelContent() {
	const [moderatorRole, helperRole, patronRole, boosterRole] =
		await Promise.all([
			ROLE_MODERATOR_BASE(),
			ROLE_EXPERT(),
			ROLE_PATRON_COSMETIC(),
			ROLE_BOOSTER_COSMETIC(),
		]);

	return [
		InfoSection({
			heading: `👋 Welcome to The Great Outdoors!`,
			body: `
			This is a space for all outdoor adventurers. Whether you're planning your first hike or breaking FKTs, camping in your back yard or on a mountaintop, looking to learn or to share, you're in the right place!

			Here you can exchange stories and tips with fellow hobbyists, share your photos and trips, get guidance from experts, and meet new folks to get outdoors with.

			So have a look around, find your people, and jump in! We're glad you're here.
			`,
			accentColor: colors.staffGreen.decimal,
		}),
		InfoSection({
			heading: `${Emoji.IconsRules} Moderation`,
			body: `
			We aim to maintain a positive, welcoming, and productive environment here. You can help accomplish this by abiding by the following guidelines:

			**1.** Respect the other members of this server. Always avoid personal attacks, bigotry, and NSFW content.

			**2.** Respect the outdoors. Know and follow the [7 Leave No Trace principles](https://lnt.org/why/7-principles/).

			**3.** Use the correct channel for your topic. Don't spam, troll, or shitpost.

			**4.** Don't use this server for solicitation or self-promotion of any kind, including posting your own links, surveys, or social media. Those with the <@&594761861770117140> role are exempt within reason.

			**5.** Explicitly political topics, and topics that are socially controversial in a way not directly related to outdoor recreation, should be avoided.

			These guidelines are derived from the server's [moderation policy](${MODERATION_POLICY_URL}), which lays out how our moderation practices work in greater detail.
			`,
			accentColor: 14988288,
		}),
		InfoSection({
			heading: `${Emoji.IconsTicket} Contacting the Moderators`,
			body: `
			This server uses a ticket system, where you can open a temporary channel to talk to the moderation team in private. The command to open a ticket is \`/tickets open\`. This is the preferred way to send reports. You can also use it to ask questions or contact the staff for any other reason.

			Anonymous reports can be made via our [Google Form](https://forms.gle/C34ofu9aNPAWmFne7).

			**Please do not DM or ping individual mods about moderation concerns.** For urgent issues, you may ping the ${moderatorRole} role.
			`,
			accentColor: colors.blue.decimal,
		}),
		InfoSection({
			heading: `${Emoji.Helper} Getting Support`,
			body: `
			TGO's Helpers are friendly community members who are experienced in outdoor adventure. They're hand-picked server ambassadors who will be happy to help you with information about outdoor skills, gear, or places to go. You can spot them by their icon (${Emoji.Helper}) and light green name.
			`,
			accentColor: 8236543,
		}),
		InfoSection({
			heading: `${Emoji.IconsRoles} XP and Levels`,
			body: `
			This server uses an XP levelling bot to reward active users with fun roles. Increase your level by chatting on the server. You can check your level with \`/rank\` and view the leaderboard with \`/leaderboard\`.

			- <@&1046499398894501938> - Level 30
			- <@&594762258710528000> - Level 20
			- <@&594760182656139265> - Level 10
			- <@&594761861770117140> - Level 5
			`,
			accentColor: 12177919,
		}),
		InfoSection({
			heading: `${Emoji.IconsWumpus} Related Projects`,
			body: `
			### ${Emoji.NewMember} The Great Outdoors Guide
			[thegreatoutdoors.guide](https://thegreatoutdoors.guide) is an all-in-one guide to camping, hiking, and backpacking, created by the members of this server. It has how-to guides, reference info, and helpful tools spanning many topics. Go to <#1229071436128190534> for more info.
			### 🧗‍♀️ Outdoors and Femme
			[Outdoors and Femme](https://discord.gg/JCfPkDpNFd) is a Discord server meant to celebrate the joys, console the woes, and discuss the practicalities of being femme in the outdoors. Anyone who identifies under the femme, trans, or nonbinary umbrella is welcome. This is an independent project not run by TGO.
			`,
			accentColor: 16711847,
		}),
		InfoSection({
			heading: `${Emoji.Coin} Supporting the Community`,
			body: `
			You can support The Great Outdoors by becoming a ${Emoji.SubscriberIcon}${patronRole} or ${Emoji.BoosterIcon}${boosterRole}!
			### ${Emoji.SubscriberIcon} Patrons
			Patrons support TGO by giving $5/month or more to fund the server's expenses. Same price and perks as a server boost, but 100% of the money goes directly to TGO instead of to Discord!
			- [Subscribe here](https://buy.stripe.com/00w6oH1EQa3p5fZdKD73G01)
			- [Manage subscription](https://billing.stripe.com/p/login/00w6oH1EQa3p5fZdKD73G01)
			### ${Emoji.BoosterIcon} Server Boosters
			Boosters support TGO by giving one or more Server Boosts, which are used to unlock more features for the server.
			- [Boost the server](https://discord.com/channels/345621611770282004/boosts)
			### Supporter Perks
			- The name color and icon corresponding to your role
			- Hoisted position in the users sidebar
			- For Nitro subscribers, use your emoji, stickers, and sounds from other servers
			- Bonus bot commands, like \`/ask\` for using ChatGPT directly inside the server
			- Use external (user-installed) Discord bots on TGO
			- Ability to change the topic status in voice channels
			### Display Customization
			- Want to support the server, but don't like the flashy role color, icon, and sidebar hoisting? You can toggle it at any time using a slash command!
			- Members who maintain 2+ server boosts, or the 2x Patron tier, can additionally request a **custom role** with any name and default emoji icon of their choosing.
			### Staff Perks
			${moderatorRole} and ${helperRole} also get these supporter perks. Additionally, they get access to certain private channels, and get to give more direct input into the development of the server.
			`,
			accentColor: 10502655,
		}),
		InfoSection({
			heading: `${Emoji.Upvote} Promoting the Server`,
			body: `
			### Review
			If this server has been valuable to you, consider writing a positive review on [Disboard](https://disboard.org/server/345621611770282004)!
			### Invite
			Share our server invite with your friends!
			${SERVER_INVITE_URL}
			`,
			accentColor: colors.booster.decimal,
		}),
		InfoSection({
			heading: `👋 Thank you for reading!`,
			body: `
			Thanks for taking the time to read the server info. If you still have questions or need help, just talk to anyone on our ${moderatorRole} or ${helperRole} teams!
			`,
		}),
	];
}
