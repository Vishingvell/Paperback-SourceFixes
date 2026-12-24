# McReader compatibility fix (Paperback 0.8)

> **UNVERIFIED UPDATE — NOT AN OFFICIAL RELEASE.** This independent patch has passed simulated compatibility tests, but has not been verified on a real iPhone or approved by Netsky or Paperback. Back up your library before testing and use at your own risk.

An unofficial compatibility patch for Netsky's McReader extension, preserving the original source ID `McReader` and incrementing the version to `2.0.13`.

## Changes

- Starts from the archived October 8, 2025 build (2.0.12) to avoid the newer dependency's unavailable Base64 decoder.
- Reads the current JSON catalogue and parses `article.comic-card` elements instead of obsolete home-page selectors.
- Preserves Most Viewed, New and Latest Updated sections and implements pagination, genre browsing, and title search.
- Leaves existing manga detail and chapter methods unchanged. Uses the catalogue's safe-mode setting.

## Installation

Back up Paperback first. In Settings → Extensions, add this base URL:

```text
https://raw.githubusercontent.com/Vishingvell/paperback-mcreader-fix/main
```

Then locate McReader and update/reload the extension. Do not delete saved tracks or library items. Actual iPhone validation is still required.

## Validation

- PASS: loads without browser or Node base64 decoders
- PASS: three Discover sections
- PASS: uses correct sort for each
- PASS: deduplicates IDs
- PASS: decodes HTML titles
- PASS: normalises relative and protocol-relative covers
- PASS: pagination stops on final page
- PASS: title search maps old results
- PASS: genre tags map from new markup
- PASS: genre filter encoded
- PASS: original manga and chapter methods retained
- PASS: invalid response
- PASS: upstream HTTP error
- PASS: zero parser match

The current catalogue was also verified to return JSON with HTML card data. All tests used synthetic page responses and a mocked Paperback 0.8 App interface, not a real iPhone. Search, chapter reading and installation must be confirmed on-device.

## Attribution

Original McReader extension by Netsky / Paperback contributors, MIT license. Upstream build: https://github.com/TheNetsky/netskys-extensions/blob/01148ddd98f5e990b337ac3d19c6d237d17f8f7b/0.8/McReader/source.js . Original source commit: 3c5b6696d9bba55edeca850c22d234f0df490e60. The separately authored compatibility change adapts to the currently observed catalogue format. See LICENSE. This is not an official Netsky or Paperback release.
