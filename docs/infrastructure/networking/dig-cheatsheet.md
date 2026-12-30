---
title: dig cheatsheet
capability: infrastructure
type: reference
maturity: seed
tags: [dns, cli]
related: [how-dns-works, debug-dns-resolution]
---

# dig cheatsheet

```bash
dig example.com              # A record via default resolver
dig +short example.com       # answer only
dig example.com MX           # specific record type
dig @1.1.1.1 example.com     # ask a specific resolver
dig +trace example.com       # walk root -> TLD -> authoritative
dig -x 1.2.3.4               # reverse lookup
```
