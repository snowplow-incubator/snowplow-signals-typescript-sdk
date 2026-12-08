---
"@snowplow/signals-core": minor
"@snowplow/signals-node": minor
---

Add `getBatchGroupAttributes` to read selected attributes from a versioned attribute group for many identifiers in one request. Each attribute maps to an array with one value per identifier, in request order, and `null` where there is no data. List-valued attributes are returned as they are, so a one-element list stays a list. The API accepts up to 100 identifiers per request; callers chunk larger sets.
