# Agent notes

## Linting and checks

Use `pnpm fix` to run the formatter and fix other auto-fixable issues.
Use `pnpm check` to run all the checks.

## Code layout

- `src/commands`, `src/listeners`, `src/interaction-handlers`: Sapphire pieces, loaded automatically by directory. Keep them thin and put the logic in `src/lib`, grouped by domain.
- `src/config`: app-level constants.
- `src/env.ts`: secrets and per-deployment values only.

Import across modules with the `#` aliases (`#lib/...`, `#config/...`).

## Discord objects

Use `channels`, `roles`, `tags`, and `homeGuild` from `#lib/discordObjects` for every role, channel, and forum tag. To add one, add an entry to `src/config/discordObjects.ts` with both its `prod` and `dev` ID; the bot refuses to start if any entry is missing or the wrong type.

## Running the bot

There is no test suite. To check a change against Discord, run `pnpm dev`. The local `.env` points at the dev bot and dev Discord server, so everything runs in a testing environment.
