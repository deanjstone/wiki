# wiki (ArgusWiki)

Native fork of [langchain-ai/openwiki](https://github.com/langchain-ai/openwiki), published here as `deanjstone/wiki` with a fresh history. The code was developed earlier as `deanjstone/argus-wiki` and inside a larger repository; that history is not published here.

## Fork status

This is a **hard fork with no live upstream tracking**. The decision (never routinely merge from `langchain-ai/openwiki`, no obligation to track releases, no upstream contributions) is recorded in [deanjstone/argus-wiki#15](https://github.com/deanjstone/argus-wiki/issues/15), an archived repository whose history is read-only. Any future upstream diff would be checked on GitHub and cherry-picked by hand.

MIT-licensed upstream code: see [`NOTICE`](NOTICE) for the notice and [`LICENSE`](LICENSE) for this repository's own license.

## Local divergence from upstream

- `src/constants.ts` / `src/arguswiki-home.ts`: `OPEN_WIKI_DIR` and `argusWikiHomeDir` are env-overridable (`ARGUSWIKI_OUTPUT_DIR`, `ARGUSWIKI_HOME`), defaulting to upstream's original paths when unset.
- `src/constants.ts`: `ArgusWikiProvider` is narrowed to `"claude-cli"` only. This fork runs headless via `ARGUSWIKI_PROVIDER=claude-cli`; all other agent backends, the LangChain/LangGraph execution core and PostHog telemetry were removed ([deanjstone/argus-wiki#35](https://github.com/deanjstone/argus-wiki/issues/35)). The provider abstraction (`ArgusWikiProvider` union, `PROVIDER_CONFIGS` keyed lookup) stays pluggable, just narrowed to one member. [`README.md`](README.md) and parts of `src/credentials.tsx` still describe the old multi-provider setup and are stale against `src/constants.ts`.

## Working here

Run `pnpm check` (it runs `scripts/ci.sh`: install, typecheck, lint, format, build, smoke test, unit tests, shell syntax) before a change is ready. Use Conventional Commits. The generated documentation of a code run goes under `arguswiki/` by default.
