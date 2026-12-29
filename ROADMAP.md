# Holoflash (HLF) — Roadmap to Exchange Readiness
Updated 2026-12-28 PT. No application submitted, $0 spent on listings.
No returns promised; HLF has no market and may stay worth $0.

Coinbase lists by merit review (business demand, legal, compliance,
technical security) and publishes no numeric thresholds. Targets below
are internal gates, not Coinbase requirements. Order matters: each
stage is evidence for the next. Submitting early risks a long re-apply
wait, so Coinbase is last, not first.

## Stage 0 — Done (Dec 27–28, 2026)
- [x] Chain live: SHA-256d Bitcoin Core fork, genesis 00001edb…78ee,
      21M cap, 50/block, halving 210k; early history preserved intact
- [x] Public repo + v0.1.0 Linux release; v0.2.0 rename/RPC fix,
      pinned upstream + full 4-file patch (SOURCE-AND-BUILD.md)
- [x] Disclosure, whitepaper, security, retarget docs published
- [x] Mining game + seed-phrase wallet live (real capped payouts from
      a separate 1,000 HLF pool): https://holoflash.pages.dev/
- [x] Explorer snapshot public (labeled, founder-node export):
      https://holoflash.pages.dev/explorer/
- [x] Name check: no live crypto "Holoflash" found; old US marks
      cancelled/abandoned. Note: ticker HLF is also Herbalife's NYSE
      stock symbol — a confusion risk to disclose, not a blocker.

## Stage 1 — Verifiability (next, free)
- [x] Public seed node reachable: `kyizepp0.free.tryportwarp.cc:17884` (home PC via free
      Portwarp tunnel; AT&T port-forward never answered externally).
      Verified 2026-12-28 PT: seed reported height 7,061, then
      founder peer synced_headers reached tip (7,142 / 7,144),
      external port check 5/5, and a fresh node synced
      genesis → 7,176 via the seed alone with tip hash matching
      the founder node. Caveat: home-PC/free-tunnel seed may
      drop/reconnect; laptop must stay awake.
- [x] Fresh independent-datadir node syncs from seed and matches tip
      (2026-12-28 PT, height 7,176; still no outside-operator node)
- [ ] Explorer served from the seed node (live, not snapshot)
- [ ] CI green on GitHub (workflow file must be added via web UI —
      the Muse GitHub App lacks workflow permission)
- [ ] Tagged v0.2.0 release with SHA256SUMS
- [ ] Founder sell/hold policy stated in DISCLOSURE.md

## Stage 2 — Outside miners and users (free)
- [ ] Public announcement (honest copy: founder mining disclosed,
      $0, experimental, no promises)
- [ ] Outside miners actually mining (target: 5+ independent nodes)
- [ ] Game players beyond founder; community channel with activity
- [ ] Checkpoints + hardcoded/DNS seeds after public sync

## Stage 3 — First market (small, honest)
- [ ] Small-exchange application (e.g. FreiExchange, free) once
      seed+explorer are independently verifiable
- [ ] Real liquidity: order book funded both sides, no wash trading,
      no paid shills — volume must be other people's
- [ ] Months of clean trading/chain history (no 51% incidents,
      no supply surprises)

## Stage 4 — Legal / compliance (paid, only if traction justifies)
- [ ] Legal entity + beneficial-owner info for compliance review
- [ ] Securities (Howey) analysis by counsel before any sale/promo
- [ ] Independent code audit
- [ ] Trademark filing decision; tax/MSB review if selling to others

## Stage 5 — Coinbase
- [ ] Coinbase Asset Hub application only after Stages 1–4 evidence
      exists: users, liquidity, explorer, audit, legal, disclosure
      current. Draft fields: APPLICATION-DRAFT.md (do not submit yet).

## Known risks (plain)
Tiny hashpower (51% attack is cheap), founder holds ~99.7% of issued
supply (~1.62% of cap, disclosed), retarget quirk documented in
RETARGET.md, no audit, no legal entity/opinion, single-operator
infrastructure, free-tunnel API for the game. Most forks stay ~$0.
