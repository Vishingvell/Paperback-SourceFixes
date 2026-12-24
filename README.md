# Paperback 0.8 Compatibility (Unofficial)

**This is the legacy distribution snapshot.** Active source development and automated publishing have moved to the [GitHub fork](https://github.com/Vishingvell/Paperback-Extensions-0.8). [Install the maintained collection here](https://vishingvell.github.io/Paperback-Extensions-0.8/0.8/). The old repository base URL is retained for existing installations; it will not receive new builds except urgent safety updates.

**Unverified community update. Not an official Paperback or upstream release.** This repository is based on the original [Netsky's Extensions 0.8](https://github.com/TheNetsky/netskys-extensions/tree/0.8). Original source authorship, author links, source IDs and license notices remain unchanged. Thanks to a community extension developer for pointing out that fixes should be made in TypeScript and compiled rather than editing generated JavaScript. That contributor is intentionally not named.

The pinned upstream revision is [25d5ae95f7da714223e593afd4d46a29a38c1bf7](https://github.com/TheNetsky/netskys-extensions/commit/25d5ae95f7da714223e593afd4d46a29a38c1bf7). The upstream LICENSE is retained; the original package metadata also declares GPL-3.0-or-later. No ownership or official endorsement is claimed.

## Quick install (Paperback 0.8)

**[Add the maintained collection to Paperback](https://vishingvell.github.io/Paperback-Extensions-0.8/0.8/)**

Open the installation page on your iPhone or iPad, then tap **Add to Paperback** to open the app. If the GitHub Pages site is not available yet, use the manual repository URL in the Install section below.

## Changes
- **Safety update:** ReadAllComics 1.0.2 is disabled because its former domain now displays unrelated content. All network operations and the former-domain links are removed. Existing users should update immediately or disable/uninstall the old extension. Do not download the unrelated app.
- Pin compatible Cheerio 1.0.0 and its HTML parser dependencies instead of resolving newer parsers that depend on missing Base64 globals in Paperback 0.8.
- McReader 2.0.14 implements the current catalogue API, section pagination, search and genre parsing in TypeScript.
- Rebuild the entire nine-source collection with the Paperback 0.8.7 toolchain. The retained source IDs and content ratings are unchanged. Sources rated ADULT upstream are excluded.
- Regression tests initialize each compiled bundle without Node Buffer or browser atob, and exercise McReader with synthetic fixtures.

The legacy npm dependency audit reported 25 vulnerabilities in the full build dependency tree (including one critical); this is not a security-reviewed release, and their applicability to generated bundles has not been assessed.

The other sources receive a shared build compatibility update only. Their live sites, chapters and iOS behavior are **not** confirmed. This is an experimental community build, not verified by Paperback or the upstream maintainer.

## Source repository

The project now has a [GitHub-recognized fork with the corrected TypeScript source](https://github.com/Vishingvell/Paperback-Extensions-0.8/tree/compat-0.8), preserving upstream history and attribution. The distribution repository remains separate to keep the existing installation link working.

## Build
See `compat/package.json`, `compat/src/McReader/`, `compat/prepare.mjs` and `compat/test.mjs`. The upstream TypeScript tree is checked out at the pinned revision, source-level changes are applied, and the 0.8.7 toolchain generates the release. Never hand-edit generated source.js files.
```sh
git clone https://github.com/TheNetsky/netskys-extensions.git upstream
git -C upstream checkout 25d5ae95f7da714223e593afd4d46a29a38c1bf7
node compat/prepare.mjs upstream
cd upstream
npm install
npm run bundle
```

## Install (Paperback 0.8 only)

Add this repository URL in Paperback's external sources settings:

`https://raw.githubusercontent.com/Vishingvell/Paperback-SourceFixes/main`

[Source-level updates and build instructions](https://github.com/Vishingvell/Paperback-Extensions-0.8/tree/compat-0.8). The published files are generated from TypeScript and passed the synthetic initialization and McReader fixture checks. This still is not verified on an actual iPhone or approved by the upstream developers.

The repository base URL is entered inside Paperback; opening the bare raw URL in a web browser may display a 404 because it is a directory, not a webpage. The [manifest](https://raw.githubusercontent.com/Vishingvell/Paperback-SourceFixes/main/versioning.json) is the actual repository index.
