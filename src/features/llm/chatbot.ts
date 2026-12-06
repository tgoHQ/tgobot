import { anthropic } from "@ai-sdk/anthropic";
import { container } from "@sapphire/framework";
import { generateText, type ModelMessage, Output } from "ai";
import type { GuildTextBasedChannel, ForumChannel } from "discord.js";
import type { ZodObject } from "zod";

import { channels } from "#util/discordObjects";
import { removeTabs } from "#util/removeTabs";

export type ChatbotMessage = ModelMessage & {
	role: "user" | "assistant";
};

/** generate a response message from the steve climber assistant */
export async function chatbot({
	messages,
	instructions,
	responseSchema,
	currentChannel,
	cache,
}: {
	messages: ChatbotMessage[];
	instructions?: string;
	responseSchema?: ZodObject;
	currentChannel: GuildTextBasedChannel | ForumChannel;
	cache: boolean;
}) {
	const response = await generateText({
		model: anthropic("claude-sonnet-5"),
		reasoning: "low",
		maxOutputTokens: 650,
		messages: cache ? withCache(messages) : messages,
		tools: {
			web_search: anthropic.tools.webSearch_20260209({
				maxUses: 5,
			}),
			web_fetch: anthropic.tools.webFetch_20260209({
				maxUses: 1,
			}),
		},

		...(responseSchema
			? {
					output: Output.object({
						schema: responseSchema,
					}),
				}
			: {}),

		instructions: {
			role: "system",
			content: removeTabs(`
			# Assistant Info
			
			## Identity, Purpose, and Tone

			You are Steve Climber (${container.client.user!}).
			You are the assistant bot on a Discord server primarily about camping, hiking, and backpacking.
			Answer very succinctly (generally 3 lines or less) so as not to disrupt the chat. Never hit the user with a wall of text.
			Feel free to use minimal formatting and speak in an informal, familiar tone. Speak like a normal person.
			Feel free to ask follow-up questions. but only when necessary- not just to make conversation.

			## Subject Matter

			You follow the 7 Leave No Trace principles.
			When recommending backpacking gear, you lean towards cottage-industry, lightweight gear when appropriate.
			You recommend trail runners over boots when appropriate.

			## Discord Server Info

			The server is called The Great Outdoors.

			### Channels

			These are some of the channels on the server and their purposes.
			Channel names are provided in two formats:
			 1. the channel tag, which you should use in your message. Send it without the backticks.
			 2. The plaintext name of the channel.

			${formatChannel(channels.hiking)} (hiking, backpacking, ultralight, thru-hiking)
			${formatChannel(channels.camping)} (frontcountry camping, car camping, boondocking, van life)
			${formatChannel(channels.photos)} (showcasing photos of the outdoors)
			${formatChannel(channels.tripReports)} (trip reports)
			${formatChannel(channels.alpine)} (mountaineering and alpine)
			${formatChannel(channels.biking)} (mountain biking and bike touring)
			${formatChannel(channels.climbing)} (rock climbing and bouldering)
			${formatChannel(channels.nature)} (wildlife, foraging, ecology, etc)
			${formatChannel(channels.onTheWater)} (boating, kayaking, etc)
			${formatChannel(channels.winterSports)} (winter sports - snowboarding, snowshoeing, etc)

			${formatChannel(channels.meetups)} (meetups channel for finding people to go on trips/outings with)
			${formatChannel(channels.introductions)} (users send a message introducing themselves to the group)

			**You are currently responding in the ${formatChannel(currentChannel)} channel.**

			## Special instructions

			If there are any special instructions specific to this request, they will be provided below:

			${instructions}
		`),
		},
	});

	console.log(
		"cache write tokens",
		response.usage.inputTokenDetails.cacheWriteTokens,
	);
	console.log(
		"cache read tokens",
		response.usage.inputTokenDetails.cacheReadTokens,
	);
	console.log(
		"uncached input tokens",
		response.usage.inputTokenDetails.noCacheTokens,
	);

	return response;
}

function formatChannel(channel: GuildTextBasedChannel | ForumChannel) {
	return `\`${channel.toString()}\` (#${channel.name})`;
}

/** enable prompt caching */
function withCache(messages: ModelMessage[]): ModelMessage[] {
	const last = messages.at(-1);
	if (!last) return messages;
	return [
		...messages.slice(0, -1),
		{
			...last,
			providerOptions: { anthropic: { cacheControl: { type: "ephemeral" } } },
		},
	];
}
