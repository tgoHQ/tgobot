import { ChannelType } from "discord.js";

/** guilds the bot runs in; each ID below has an entry per guild */
export const guildIds = {
	prod: "345621611770282004",
	dev: "772841324407423036",
} as const;

export const roleIds = {
	attachments: { prod: "1475193786002051235", dev: "1521316899298869300" },
	boosterBase: { prod: "647912481594802219", dev: "1333862063386394744" },
	boosterCosmetic: { prod: "1430529512008843407", dev: "1430532678095999028" },
	bot: { prod: "345668792971427862", dev: "1137931225248583710" },
	expert: { prod: "951185787280576542", dev: "1333861981173841991" },
	honeypot: { prod: "1443490355604623410", dev: "1443496314582208734" },
	introduced: { prod: "663279489740046338", dev: "1165043857717739602" },
	leavingAlert: { prod: "594760182656139265", dev: "1165043857717739602" },
	moderatorBase: { prod: "345624445144006667", dev: "1048429583474626610" },
	moderatorCosmetic: { prod: "845083800132124692", dev: "1456009084204486748" },
	patronBase: { prod: "1225095691903303711", dev: "1456009409716158649" },
	patronCosmetic: { prod: "1455317286427820194", dev: "1456009459104088247" },
	perks: { prod: "1455314199646310661", dev: "1456009593816617032" },
	verified: { prod: "594761861770117140", dev: "1587943288177033316" },
	vcPing: { prod: "1050753398569455616", dev: "1050738822771658827" },
};

export const channelIds = {
	alert: {
		type: ChannelType.GuildText,
		prod: "927302433217060914",
		dev: "1165049452122357850",
	},
	alpine: {
		type: ChannelType.GuildText,
		prod: "1168641589594300466",
		dev: "1165456578024058880",
	},
	biking: {
		type: ChannelType.GuildText,
		prod: "345626983289585676",
		dev: "1165456526962593833",
	},
	bots: {
		type: ChannelType.GuildText,
		prod: "594194330533494785",
		dev: "1049128945095811143",
	},
	camping: {
		type: ChannelType.GuildText,
		prod: "1274006290191876116",
		dev: "1268641217311412236",
	},
	climbing: {
		type: ChannelType.GuildText,
		prod: "628446727296516097",
		dev: "1165456539008651394",
	},
	hiking: {
		type: ChannelType.GuildText,
		prod: "345644809366798357",
		dev: "1165456191275671624",
	},
	info: {
		type: ChannelType.GuildText,
		prod: "345623361742962691",
		dev: "1165455165093056574",
	},
	introductions: {
		type: ChannelType.GuildText,
		prod: "705869060939972648",
		dev: "1073309027649454180",
	},
	log: {
		type: ChannelType.GuildText,
		prod: "867225225607249960",
		dev: "1191033139741597736",
	},
	meetups: {
		type: ChannelType.GuildForum,
		prod: "1217899029396983970",
		dev: "1165456235756273734",
	},
	modChat: {
		type: ChannelType.GuildText,
		prod: "525332986913357843",
		dev: "1224926666434805892",
	},
	modlog: {
		type: ChannelType.GuildAnnouncement,
		prod: "861918339542155315",
		dev: "1049113472287379466",
	},
	nature: {
		type: ChannelType.GuildText,
		prod: "898630542457700372",
		dev: "1165456565927673919",
	},
	onTheWater: {
		type: ChannelType.GuildText,
		prod: "345632320252018688",
		dev: "1165456678012080269",
	},
	photos: {
		type: ChannelType.GuildForum,
		prod: "1238947654013157437",
		dev: "1239600862435999925",
	},
	townHall: {
		type: ChannelType.GuildAnnouncement,
		prod: "345636937513697281",
		dev: "1165455410212372480",
	},
	tripReports: {
		type: ChannelType.GuildForum,
		prod: "1019671721676120074",
		dev: "1165456261865816156",
	},
	winterSports: {
		type: ChannelType.GuildText,
		prod: "650428950522232833",
		dev: "1165456700527099955",
	},
} as const;

export const tagIds = {
	photoOfTheWeek: {
		forum: "photos",
		prod: "1239597716971982918",
		dev: "1239956345373855786",
	},
} as const;
