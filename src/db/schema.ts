import { sql } from "drizzle-orm";
import {
	check,
	pgTable,
	serial,
	text,
	timestamp,
	uniqueIndex,
} from "drizzle-orm/pg-core";

/** moderation notes about a user */
export const userNotes = pgTable("user_notes", {
	/** synthetic primary key */
	id: serial("id").primaryKey(),
	/** ID of the Discord user that this note is about */
	userId: text("user_id").notNull(),
	/** ID of the Discord user who created the note */
	authorId: text("author_id").notNull(),
	/** the actual text content of the note */
	content: text("content").notNull(),
	/** creation timestamp of the note */
	createdAt: timestamp("created_at").notNull().defaultNow(),
});

/** users who should trigger a mod alert if they join the guild */
export const joinAlerts = pgTable("join_alerts", {
	/** synthetic primary key */
	id: serial("id").primaryKey(),
	/** ID of the Discord user to alert on when they join */
	userId: text("user_id").notNull().unique(),
	/** ID of the moderator who added this join alert */
	authorId: text("author_id").notNull(),
	/** optional reason for the join alert */
	reason: text("reason"),
	/** creation timestamp of the join alert */
	createdAt: timestamp("created_at").notNull().defaultNow(),
});

/** a recorded in-person meetup between two members, shown on both members' lists */
export const metUsers = pgTable(
	"met_users",
	{
		/** synthetic primary key */
		id: serial("id").primaryKey(),
		/** ID of the Discord user who recorded the meetup */
		recorderId: text("recorder_id").notNull(),
		/** ID of the Discord user the recorder met */
		metUserId: text("met_user_id").notNull(),
		/** creation timestamp of the record */
		createdAt: timestamp("created_at").notNull().defaultNow(),
	},
	(table) => [
		uniqueIndex("met_users_pair_unique").on(
			sql`least(${table.recorderId}, ${table.metUserId})`,
			sql`greatest(${table.recorderId}, ${table.metUserId})`,
		),
		check("no_self_meetup", sql`${table.recorderId} <> ${table.metUserId}`),
	],
);
