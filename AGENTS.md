# Agent notes

## Linting and checks

Use `pnpm fix` to run the formatter and fix other auto-fixable issues.
Use `pnpm check` to run all the checks.

## Code layout

- `src/commands`, `src/listeners`, `src/interaction-handlers`: Sapphire pieces, loaded automatically by directory. Keep them thin and put the logic in `src/features`, grouped by domain.
- `src/config`: app-level constants.
- `src/env.ts`: secrets and per-deployment values only.

Import across modules with the `#` aliases (`#features/...`, `#config/...`).

## Discord objects

Use `channels`, `roles`, `tags`, and `homeGuild` from `#util/discordObjects` for every role, channel, and forum tag. To add one, add an entry to `src/config/discordObjects.ts` with both its `prod` and `dev` ID; the bot refuses to start if any entry is missing or the wrong type.

## Message components

Build Discord messages in `.tsx` files from the JSX components in `src/components/ui`, which render to discord.js builders. Pass JSX to a message's `components` through `fromJsx(…)`, and a `<Modal>` to `showModal` through `modalFromJsx(…)`. Before building a message, look in `src/components` for an existing component, and add a reusable one rather than one-off builder code.

- Write multi-line markdown as ``<Text>{`…`}</Text>``; JSX joins plain text onto one line.
- Child kinds are checked when the message is built, not by TypeScript, so render a changed message once to confirm it.

## Running the bot

There is no test suite. To check a change against Discord, run `pnpm dev`. The local `.env` points at the dev bot and dev Discord server, so everything runs in a testing environment.
