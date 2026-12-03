import { db } from "#db/drizzle";
import { and, desc, eq, lte, sql } from "drizzle-orm";
import { vouches } from "#db/schema";
import { User } from "discord.js";
import humanizeDuration from "humanize-duration";
import { getDuration } from "#util/getDuration";

/** how long a new vouch stays hidden before it shows publicly, in milliseconds */
const VISIBILITY_DELAY = getDuration.days(7);

/** the visibility delay as readable text, e.g. "1 week" */
export const VISIBILITY_DELAY_TEXT = humanizeDuration(VISIBILITY_DELAY);

/** save a new vouch to the database */
export async function createVouch(opts: {
	targetUser: User;
	author: User;
	comment: string | null;
}) {
	const [row] = await db
		.insert(vouches)
		.values({
			userId: opts.targetUser.id,
			authorId: opts.author.id,
			comment: opts.comment,
		})
		.returning();

	return row!;
}

/** all vouches for a user, including ones still in the visibility delay */
export async function getAllVouchesForUser(userId: string) {
	return db.query.vouches.findMany({
		where: eq(vouches.userId, userId),
	});
}

/** vouches for a user that are past the visibility delay, newest first */
export async function getPublicVouchesForUser(userId: string) {
	return db.query.vouches.findMany({
		where: and(
			eq(vouches.userId, userId),
			lte(
				vouches.createdAt,
				sql`now() - make_interval(secs => ${VISIBILITY_DELAY / 1000})`,
			),
		),
		orderBy: desc(vouches.createdAt),
	});
}

/** vouches a user has given, newest first */
export async function getVouchesByAuthor(authorId: string) {
	return db.query.vouches.findMany({
		where: eq(vouches.authorId, authorId),
		orderBy: desc(vouches.createdAt),
	});
}

/** deletes a vouch and returns it, or null if it was already gone */
export async function deleteVouch(id: number) {
	const [row] = await db.delete(vouches).where(eq(vouches.id, id)).returning();

	return row ?? null;
}
