---
title: Debug DNS resolution
capability: infrastructure
type: howto
maturity: seed
tags: [dns, troubleshooting]
related: [how-dns-works, dig-cheatsheet]
---

# Debug DNS resolution

Goal: find out which layer returns a wrong or missing answer.

## Steps

1. Ask your default resolver: `dig example.com`.
2. Ask a public resolver: `dig @1.1.1.1 example.com`. If they differ, suspect the local resolver or its cache.
3. Walk the hierarchy: `dig +trace example.com`. The first wrong hop is the culprit.
4. Ask the authoritative server directly: `dig @ns1.example.com example.com`.
5. Check the TTL in the answer to know how long a stale value may persist.

## Verify

The same answer comes back from the default resolver and the authoritative server.

## Related

- [How DNS works](how-dns-works.md)
- [dig cheatsheet](dig-cheatsheet.md)
