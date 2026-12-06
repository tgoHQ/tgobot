import type { AnyThreadChannel } from "discord.js";

import type { CronJob } from "#jobs/index";
import { channels, tags } from "#util/discordObjects";
import { getDuration } from "#util/getDuration";

export const photoOfWeekJob: CronJob = {
	// run every Friday at 5pm ET
	schedule: "0 22 * * 5",
	execute: photoOfTheWeek,
};

async function photoOfTheWeek() {
	console.log("Awarding photo of the week");

	//fetch all active threads
	const allActiveThreads = await channels.photos.threads.fetchActive(false);

	console.log(`Found ${allActiveThreads.threads.size} active threads`);

	//find all threads created in the last 7 days
	const thisWeekThreads: AnyThreadChannel[] = [];
	allActiveThreads.threads.forEach((thread) => {
		if (!thread.createdAt) return;
		if (thread.createdAt.getTime() < Date.now() - getDuration.days(7)) return;

		thisWeekThreads.push(thread);
	});

	console.log(
		`Found ${
			thisWeekThreads.length
		} threads from the last 7 days: ${thisWeekThreads.map(
			(thread) => thread.name,
		)}`,
	);

	//find the number of beans on each one
	const beansPerThread = await Promise.all(
		thisWeekThreads.map(async (thread) => {
			const post = await thread.fetchStarterMessage({
				cache: false,
				force: true,
			});

			if (!post) return 0;

			const reaction = post.reactions.resolve("🫘");
			if (!reaction) return 0;

			await reaction.fetch();

			return reaction.count;
		}),
	);

	for (let i = 0; i < thisWeekThreads.length; i++) {
		console.log(
			`Thread ${thisWeekThreads[i]!.name} has ${beansPerThread[i]} beans on it`,
		);
	}

	//find the thread with the most beans
	const winnerThread =
		thisWeekThreads[beansPerThread.indexOf(Math.max(...beansPerThread))]!;

	//send a message to that thread
	await winnerThread.send(
		`This post has been awarded "Photo of the Week". Congrats to <@${winnerThread.ownerId}>!`,
	);

	//give the thread the "photo of the week" tag
	const existingTags = winnerThread.appliedTags;
	//if the photo of the week tag is already applied, remove it
	const existingTagsCleaned = existingTags.filter(
		(tag) => tag !== tags.photoOfTheWeek.id,
	);
	await winnerThread.setAppliedTags([
		tags.photoOfTheWeek.id,
		...existingTagsCleaned,
	]);

	//post in town-hall channel
	await channels.townHall.send({
		content: `### Photo of the Week\n\nCongrats to <@${winnerThread.ownerId}> for winning Photo of the Week with their post ${winnerThread.url}!`,
	});
}
