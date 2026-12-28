# Holoflash (HLF) — Whitepaper / Technical Overview
Draft 2026-12-27 PT. No investment is offered; no returns promised.

## Purpose
Holoflash is an independent SHA-256d proof-of-work chain forked from
Bitcoin Core, created 2026-12-27 by Nick Brogdon. It exists as an
open, mineable, fixed-supply digital currency experiment with the
same monetary schedule as Bitcoin and its own genesis/network.
It has no company, no ICO, no sale, and currently no market, users,
or liquidity beyond the founder. Most such forks remain worth ~$0;
adoption by miners/users/exchanges is not guaranteed.

## Parameters
| Item | Value |
|---|---|
| Max supply | 21,000,000 HLF |
| Initial reward | 50 HLF/block |
| Halving | every 210,000 blocks |
| Target block time | 10 minutes |
| Retarget | every 2,016 blocks (see RETARGET.md quirk) |
| Algorithm | SHA-256d proof of work |
| Genesis | 2026-12-27, hash 00001edb…78ee, bits 0x1f00ffff |
| Genesis message | "Holoflash 27 Dec 2026: fair launch, no premine, mined like Satoshi" |
| Network magic | 484c4601 |
| Ports | P2P 21333, RPC 21332 |
| Addresses | legacy H… (0x28), P2SH h… (0x64), bech32 hlf1…, WIF 0xa8 |
| Premine in code | none; founder early mining disclosed in DISCLOSURE.md |
| Admin/alert keys | none |

Buried deployments (BIP34/65/66, CSV, SegWit, Taproot) active from
height 0. No checkpoints, DNS seeds, or assumeutxo data yet.

## Distribution
Coins are created only by mining. Founder mined ~1%+ of supply
privately before public launch (exact amount in DISCLOSURE.md,
verifiable on-chain once the seed/explorer is public). Anyone may
mine with the published node software once a public seed exists;
early difficulty is CPU-mineable, SHA-256 ASICs would dominate if
hashpower arrives.

## Source & releases
- Repo: https://github.com/BrogDog-1/holoflash
- Release v0.1.0 (Linux x86_64): holoflashd + holoflash-cli,
  SHA256 published in repo/release.
- Full source = Bitcoin Core upstream + holoflash-chainparams.patch
  (2 files). See BUILD.md. Clean full-source publication + CI +
  version-string rename are pending readiness items.

## Roadmap (free, no promises)
1. Publish disclosure + security docs (this package).
2. Public seed node(s) + block explorer syncing the existing early
   chain intact; add checkpoints after public sync.
3. Recruit outside miners; harden peer discovery (DNS/hardcoded seeds).
4. Small-exchange application (e.g. FreiExchange) once verifiable.
5. Larger exchanges (incl. Coinbase) only if real demand/liquidity
   and legal/compliance review support it.

## Risks
Tiny hashpower (51% attack), no audit, retarget quirk, no market,
regulatory uncertainty, founder concentration disclosed above.
