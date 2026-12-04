import { db } from "#db/drizzle";
import { desc, eq, or } from "drizzle-orm";
import { metUsers } from "#db/schema";
import type { User } from "discord.js";

export type MetUser = typeof metUsers.$inferSelect;

/** save a new meetup to the database */
export async function createMetUser(opts: { recorder: User; metUser: User }) {
	const [row] = await db
		.insert(metUsers)
		.values({ recorderId: opts.recorder.id, metUserId: opts.metUser.id })
		.returning();

	return row!;
}

/** meetups a user is part of, whichever side recorded them, newest first */
export async function getMetUsers(userId: string) {
	return db.query.metUsers.findMany({
		where: or(eq(metUsers.recorderId, userId), eq(metUsers.metUserId, userId)),
		orderBy: desc(metUsers.createdAt),
	});
}

/** the other member in a meetup, from the point of view of `userId` */
export function getOtherUserId(metUser: MetUser, userId: string) {
	return metUser.recorderId === userId ? metUser.metUserId : metUser.recorderId;
}

/** deletes a meetup and returns it, or null if it was already gone */
export async function deleteMetUser(id: number) {
	const [row] = await db
		.delete(metUsers)
		.where(eq(metUsers.id, id))
		.returning();

	return row ?? null;
}
