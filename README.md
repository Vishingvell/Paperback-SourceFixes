# Paperback 0.8 Compatibility (Unofficial)

**Unverified community update. Not an official Paperback or upstream release.** This repository is based on the original [Netsky's Extensions 0.8](https://github.com/TheNetsky/netskys-extensions/tree/0.8). Original source authorship, author links, source IDs and license notices remain unchanged. Thanks to a community extension developer for pointing out that fixes should be made in TypeScript and compiled rather than editing generated JavaScript. That contributor is intentionally not named.

The pinned upstream revision is [25d5ae95f7da714223e593afd4d46a29a38c1bf7](https://github.com/TheNetsky/netskys-extensions/commit/25d5ae95f7da714223e593afd4d46a29a38c1bf7). The upstream LICENSE is retained; the original package metadata also declares GPL-3.0-or-later. No ownership or official endorsement is claimed.

## Changes
- Pin compatible Cheerio 1.0.0 and its HTML parser dependencies instead of resolving newer parsers that depend on missing Base64 globals in Paperback 0.8.
- McReader 2.0.14 implements the current catalogue API, section pagination, search and genre parsing in TypeScript.
- Rebuild the entire nine-source collection with the Paperback 0.8.7 toolchain. The retained source IDs and content ratings are unchanged. Sources rated ADULT upstream are excluded.
- Regression tests initialize each compiled bundle without Node Buffer or browser atob, and exercise McReader with synthetic fixtures.

The legacy npm dependency audit reported vulnerabilities in the full build dependency tree, and this is not a security-reviewed release.

The other retained sources receive a shared build compatibility update only. Their live sites, chapters and iOS behavior are **not** confirmed. This is an experimental community build, not verified by Paperback or the upstream maintainer.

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

Install the published release only after its CI build passes. The filtered nine-source release stays available until then.
