<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://shieldcn.dev/header/grid.svg?title=tgobot&subtitle=The%20Discord%20bot%20for%20The%20Great%20Outdoors&glow=137c5a&mode=dark">
  <img alt="tgobot: the Discord bot for The Great Outdoors" src="https://shieldcn.dev/header/grid.svg?title=tgobot&subtitle=The%20Discord%20bot%20for%20The%20Great%20Outdoors&glow=137c5a&mode=light">
</picture>

[![CI](https://shieldcn.dev/github/ci/tgoHQ/tgobot.svg?variant=secondary&size=sm)](https://github.com/tgoHQ/tgobot/actions/workflows/check.yml)
[![License](https://shieldcn.dev/github/license/tgoHQ/tgobot.svg?variant=secondary&size=sm)](LICENSE)
[![Discord members](https://shieldcn.dev/discord/members/ErtS8y4.svg?variant=secondary&size=sm)](https://discord.gg/ErtS8y4)

</div>

## Features

|                |                                                                                                                                               |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| **Moderation** | Warnings, timeouts, kicks, and bans with DM notices and a mod log; user notes and infractions; member inspection; join alerts; honeypot traps |
| **Logging**    | Message edits and deletions, member joins and leaves, bans, and reactions                                                                     |
| **Onboarding** | Introduction checks, automatic roles, and a self-updating info channel                                                                        |
| **Channels**   | Guidelines for photo, trip report, and meetup posts; photo of the week; auto-published announcements                                          |
| **Steve**      | An AI chatbot that answers when mentioned                                                                                                     |
| **Community**  | Mutual "met IRL" records, booster perks, and voice channel pings                                                                              |
| **Reference**  | Guide search, snippets, climbing grade conversion, and tracking-free links                                                                    |

## Setup

You'll need Node.js 26, pnpm, PostgreSQL, a Discord bot application, and an Anthropic API key.

```bash
pnpm install
pnpm db push # create the database schema
```

Create a `.env` with the values listed in [`src/env.ts`](src/env.ts). `GUILD_ID` must be one of the guilds in [`src/config/discordObjects.ts`](src/config/discordObjects.ts), which holds that guild's role, channel, and tag IDs.

## Running

```bash
pnpm dev                 # build and run, rebuilding on change
pnpm build && pnpm start # production
```

## License

[AGPL-3.0](LICENSE)
