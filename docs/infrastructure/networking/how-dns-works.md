---
title: How DNS works
capability: infrastructure
type: concept
maturity: seed
tags: [dns, networking]
depends_on: []
related: [dig-cheatsheet, debug-dns-resolution, ttl]
sources: [rfc-1034]
---

# How DNS works

DNS maps names to records through a hierarchy of servers.
Answers are cached at every layer for a time set by the record's TTL.

## Problem

People use names, machines use IP addresses, and the mapping changes.

## How it works

1. An application asks the stub resolver on the host.
2. The stub forwards to a recursive resolver (ISP, corporate, or 1.1.1.1 / 8.8.8.8).
3. On a cache miss the recursive resolver asks a root server, which points to the TLD servers (`.com`).
4. The TLD servers point to the domain's authoritative name servers.
5. The authoritative server returns the record. Each layer caches it for its [TTL](../../glossary/ttl.md).

Common record types: A, AAAA, CNAME, NS, MX, TXT.

## Forces / trade-offs

| Choice | Velocity | Reliability | Cost |
|---|---|---|---|
| low TTL | changes apply fast | more load on authoritative servers, depends on them more | more queries |
| high TTL | slow to change | survives short authoritative outages | fewer queries |

## Where it bites (SRE view)

- Failover is limited by TTL, and some resolvers ignore low TTLs.
- Negative answers (NXDOMAIN) are cached too.
- DNS is a dependency of almost everything, so it is often the hidden cause of an incident.

## Related

- [dig cheatsheet](dig-cheatsheet.md)
- [Debug DNS resolution](debug-dns-resolution.md)
- Source: [RFC 1034](../../sources/rfc-1034.md)
