# @snowplow/signals-node

## 0.6.1

### Patch Changes

- 13fe542: Bump axios to ^1.22.0
- @snowplow/signals-core@0.6.1

## 0.6.0

### Minor Changes

- f3dbd9e: Add `getBatchGroupAttributes` to read selected attributes from a versioned attribute group for many identifiers in one request. Each attribute maps to an array with one value per identifier, in request order, and `null` where there is no data. List-valued attributes are returned as they are, so a one-element list stays a list. The API accepts up to 100 identifiers per request; callers chunk larger sets.

### Patch Changes

- Updated dependencies [f3dbd9e]
  - @snowplow/signals-core@0.6.0

## 0.5.0

### Minor Changes

- d97768c: Return the score tier from `getPredictiveAttributeScore`. `PredictiveAttributeScore` gains an optional `tier`: the name of the training's score tier the score falls in, absent when the score falls in no tier or the model has no tiers.
- b90421c: Add `getPredictiveAttributeScore` method to score a published predictive attribute for an entity from the `GET /api/v1/predictive_attribute` endpoint. Takes one identifier per attribute key used by the model's input attribute groups and returns a `PredictiveAttributeScore`.

### Patch Changes

- 07f7d69: Update `axios` from a pinned `1.19.0` to `^1.21.1` to resolve high-severity advisories (prototype-pollution gadgets, redirect-based SSRF, header injection, ReDoS, and HTTP/2 DNS/proxy-control bypass), which also pulls in a patched `follow-redirects`. No public API changes.
- fed0508: Fetch the BDP access token once when concurrent requests find it missing or expired, instead of once per request. The token is now refreshed 30 seconds before it expires, and an error or empty token response now fails with `Failed to fetch access token` instead of sending `Bearer undefined`. The error message now includes the underlying reason.
- e60c904: Export `SnowplowStandardAttributeKeys` as a value, so the enum members can be used at runtime (for example `SnowplowStandardAttributeKeys.DOMAIN_SESSION_ID`) instead of only as a type.
- Updated dependencies [07f7d69]
- Updated dependencies [fed0508]
- Updated dependencies [e60c904]
- Updated dependencies [d97768c]
- Updated dependencies [b90421c]
  - @snowplow/signals-core@0.5.0

## 0.4.2

### Patch Changes

- 2402aa5: Add package descriptions so the packages have a summary on npm.
- 2402aa5: Expand the package READMEs so the npm pages carry the same overview, usage examples, and links as the repository README.
- 2402aa5: Rename `LICENSE.md` to `LICENSE` as the file is plain-text Apache 2.0, not Markdown. Updates the `license` field in each `package.json` accordingly.
- Updated dependencies [2402aa5]
- Updated dependencies [2402aa5]
- Updated dependencies [2402aa5]
  - @snowplow/signals-core@0.4.2

## 0.4.1

### Patch Changes

- 5af641a: Update axios version to latest stable 1.19.0 to resolve open security advisories
- Updated dependencies [5af641a]
  - @snowplow/signals-core@0.4.1

## 0.4.0

### Minor Changes

- 28d785d: Add `getAgenticContext` method to read the buffered event log for an identifier from the `GET /api/v1/event_log` endpoint. Returns a structured `AgenticContextResponse` by default, or an LLM-ready plain-text string when `format: "narrative"` is passed.

### Patch Changes

- Updated dependencies [28d785d]
  - @snowplow/signals-core@0.4.0

## 0.3.1

### Patch Changes

- d5f7b80: Update axios version to latest stable 1.15.1
- Updated dependencies [d5f7b80]
  - @snowplow/signals-core@0.3.1

## 0.3.0

### Patch Changes

- Updated dependencies [6723bec]
- Updated dependencies [82a90c7]
  - @snowplow/signals-core@0.3.0

## 0.2.0

### Minor Changes

- ae7c38c: Adding sandbox authentication support
- f13e814: Renames for the latest API version

### Patch Changes

- Updated dependencies [ae7c38c]
- Updated dependencies [f13e814]
  - @snowplow/signals-core@0.2.0

## 0.1.2

### Patch Changes

- 71001ad: Add SDK version on header
- Updated dependencies [71001ad]
  - @snowplow/signals-core@0.1.2

## 0.1.1

### Patch Changes

- ba98a89: Fix MJS import syntax error from unused typings
- Updated dependencies [ba98a89]
  - @snowplow/signals-core@0.1.1

## 0.1.0

### Minor Changes

- e58487f: Add getBatchServiceAttributes method

### Patch Changes

- 13be84c: Add proper error message on API exceptions
- Updated dependencies [e58487f]
- Updated dependencies [13be84c]
  - @snowplow/signals-core@0.1.0

## 0.0.6

### Patch Changes

- fd1b113: Allow any custom entity identifiers to be used to fetch online attributes
- 31c13c8: Removed `getOnlineAttributes` and replaced with `getViewAttributes` and `getServiceAttributes`
- Updated dependencies [fd1b113]
- Updated dependencies [31c13c8]
  - @snowplow/signals-core@0.0.6

## 0.0.5

### Patch Changes

- af493e2: Update entity identifiers for GetOnlineAttributes
- Updated dependencies [af493e2]
  - @snowplow/signals-core@0.0.5

## 0.0.4

### Patch Changes

- 184ae7e: Adjusting to new online-features API
- Updated dependencies [184ae7e]
  - @snowplow/signals-core@0.0.4

## 0.0.3

### Patch Changes

- ef85958: Update changelogs with instructions
- Updated dependencies [ef85958]
  - @snowplow/signals-core@0.0.3

## 0.0.2

### Patch Changes

- 2645ead: First public publish :rocket:
- Updated dependencies [2645ead]
  - @snowplow/signals-core@0.0.2
