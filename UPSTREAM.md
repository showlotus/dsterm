# Upstream lineage

The 20 packages under `packages/` were copied wholesale from the opencode upstream to build dsterm, a DeepSeek Web terminal client.

- Upstream repository: https://github.com/sst/opencode
- Branch: `dev`
- Base commit: `a8091a2ea0339424457bf73cfda9a37d0a2d97a3`
  (2026-10-30, `fix(app): add top inset to recently closed menu search (#60652)`)
- Copy date: 2026-10-31
- Reference tag: `opencode-upstream-a8091a2` (points at the import commit; use `git diff opencode-upstream-a8091a2 -- packages/tui` to compare later changes)

## Sync history

### 2026-12-02: TUI path only, anchored at `cf3ad942c0026e0125a6f112d0f429a720a0d12b`

Upstream release commit (2026-11-29, `chore(release): v2.4.3 (#67186)`). The upstream repository now lives at https://github.com/anomalyco/opencode; `sst/opencode` redirects there.

- Updated to `cf3ad942`: tui, client, theme, merman, latex, plugin, schema, protocol, httpapi-codegen
- Partially updated in `util`: `text-boundary`, `execute-output`, `session-turn`
- `cli` ports fixes #67047, #63152, #51554 and #65262
- Kept at `a8091a2`: core, ai, codemode, server, simulation, plugin-browser, http-recorder, script, ui
- `@opentui/core`, `@opentui/keymap`, `@opentui/solid` moved from 0.8.0 to 0.9.9; `effect` stays at 4.0.6

## Copied scope

`packages/` (sources otherwise unchanged): tui, client, core, ai, protocol, schema, plugin, plugin-browser, codemode, httpapi-codegen, http-recorder, server, cli, script, theme, ui, util, latex, merman, simulation

Root configuration (merged from upstream): package.json (workspaces.catalog with 64 entries + 18 patchedDependencies), tsconfig.json, patches/

> Note: `git diff` against the base commit shows zero content differences for the cli, server, and script packages (they were downloaded via the earlier `da87c475` commit).

## Known deviations from upstream

1. `bunfig.toml` adds `linker = "hoisted"` to fix an `RGBA instanceof` crash caused by duplicate `@opentui/core` instances under isolated installs (the TUI crashed on startup)
2. `workspaces` is narrowed to `packages/*` (upstream uses the full 32-package graph)
3. `trustedDependencies` keeps only esbuild, node-pty, and protobufjs
4. Upstream `bun.lock` was not copied; dependencies were re-resolved locally against npmmirror
5. `packages/sdk` and `packages/service` are dsterm-owned placeholders (not created yet; git does not track empty directories)
6. `packages/protocol/src/groups/schedule.ts`, `packages/schema/src/schedule.ts` and `ScheduleNotFoundError` were removed upstream (replaced by automations). They are kept here and `ScheduleEndpoints` stays mounted in `ExperimentalGroup`, because core and server at `a8091a2` still import them
7. `packages/server/src/handlers/flag.ts` answers the newer protocol's `server.flag` group with an empty table, so the server at `a8091a2` still boots
8. core and server no longer type-check against the newer schema and protocol (about 200 errors); syncing them to `cf3ad942` is the only fix
9. Default transcript verbosity is `medium` (`packages/tui/src/routes/session/grouping/session.ts`); upstream defaults to `low`, which folds reasoning into an activity row
