---
title: "How Payment Systems Actually Work"
description: "A backend engineer's breakdown of ISO 8583, clearing, and settlement — the plumbing behind every card swipe."
pubDate: 2025-11-12
tags: ["fintech", "payments", "backend", "iso8583"]
---

Every time you tap your card at a coffee shop, a chain of systems springs into action — most of them running Java on aged hardware in data centres you'll never visit. This post is my attempt to demystify that chain.

## The Players

A card payment involves at least four parties:

- **Issuer** — the bank that gave you the card (HSBC, Chase, etc.)
- **Acquirer** — the bank that signed up the merchant (Worldpay, Adyen, etc.)
- **Card scheme** — the network that connects them (Visa, Mastercard)
- **Merchant** — your coffee shop

## ISO 8583: The Language of Payments

Most card networks speak **ISO 8583**, a binary message format first standardised in 1987 and stubbornly still dominant. A message is a bitmap followed by data elements — think of it as a very terse protocol buffer with no schema file.

```
MTI:  0100           # Authorization request
Bit 2:  PAN          # Primary Account Number (card number)
Bit 4:  Amount       # In minor units (e.g. 495 = £4.95)
Bit 7:  Transmission datetime
Bit 11: STAN         # System Trace Audit Number — your trace ID
Bit 41: Terminal ID
Bit 49: Currency code (826 = GBP)
```

Parsing ISO 8583 in Java means bit-shifting through a `byte[]` — good fun, and a great way to appreciate protobuf.

## Authorization

When you tap your card, the terminal sends an **0100 Authorization Request** upstream:

```
Terminal → Acquirer → Scheme → Issuer
```

The issuer checks your balance, fraud rules, and 3DS if needed, then sends back an **0110 Authorization Response** with a two-digit response code (`00` = approved, `51` = insufficient funds, etc.).

This round-trip is expected to complete in **under 2 seconds**. In practice, it involves TCP connections crossing continents, HSM lookups for PIN verification, and ML fraud scoring — all in that window.

## Clearing and Settlement

Authorization is just a promise. The money doesn't actually move until **clearing**:

1. **Clearing** — the acquirer sends the day's batch of authorised transactions to the scheme (usually overnight via ISO 8583 `0220` advice messages or proprietary files).
2. **Settlement** — the scheme calculates net positions between issuers and acquirers, then triggers RTGS transfers (Faster Payments, SEPA, Fedwire) to move actual funds.

The gap between authorization and settlement is why hotels can hold funds on your card for days.

## Why This Is Hard

- **Idempotency**: networks are unreliable; you'll receive duplicate messages and must deduplicate on STAN + terminal ID + date.
- **Reversals**: partial captures, voids, and refunds each have their own message flows.
- **Time zones**: settlement dates are scheme-time, not local time — this burns everyone eventually.
- **Regulatory variance**: PSD2 in Europe, Durbin in the US, RBI mandates in India — same protocol, wildly different rules layered on top.

## Takeaway

Payments look simple from the outside and are genuinely complex inside. The ISO 8583 spec is a PDF from 1987 that costs money to download, the test environments go down on bank holidays, and your production traffic will hit edge cases the spec doesn't cover.

I find it fascinating. More posts on the order matching side of things coming soon.
