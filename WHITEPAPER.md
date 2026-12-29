# Holoflash (HLF) — Whitepaper / Technical Overview
Updated 2026-12-28 PT (height 7,177, issued 358,850 HLF). No investment is offered; no returns promised.

## Purpose
Holoflash is an independent SHA-256d proof-of-work chain forked from
Bitcoin Core, created 2026-12-27 by Nick Brogdon. It exists as an
open, mineable, fixed-supply digital currency experiment with the
same monetary schedule as Bitcoin and its own genesis/network.
It has no company, no ICO, no sale, and currently no market or
liquidity, and no confirmed outside miners/users yet. A mining game
with capped real payouts and a seed-phrase wallet is live at
https://holoflash.pages.dev/ with a labeled explorer snapshot at
https://holoflash.pages.dev/explorer/ (founder-node export).
Public seed `kyizepp0.free.tryportwarp.cc:17884` verified 2026-12-28 PT (fresh node
synced genesis → 7,176 via the seed alone, tip matched founder;
home-PC/free-tunnel seed, may drop/reconnect). Most such forks remain worth ~$0;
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
Coins are created only by mining. Founder mined 357,900 HLF
(~99.7% of issued, ~1.70% of cap at height 7,177) privately before
public launch (DISCLOSURE.md; verifiable on-chain via the public
seed above). A 1,000 HLF game payout pool was funded from the founder
wallet; claims pay on-chain with caps and manual approval. Anyone may
mine with the published node software via `-addnode=kyizepp0.free.tryportwarp.cc:17884`;
early difficulty is CPU-mineable, SHA-256 ASICs would dominate if
hashpower arrives.

## Source & releases
- Repo: https://github.com/BrogDog-1/holoflash
- Release v0.1.0 (Linux x86_64): holoflashd + holoflash-cli,
  SHA256 published in repo/release.
- Full source = pinned Bitcoin Core commit + holoflash-full.patch
  (4 files). See SOURCE-AND-BUILD.md. Client renamed Holoflash
  v0.2.0; CI workflow written but pending web-UI add (GitHub App
  lacks workflow permission); v0.2.0 release packaging pending.

## Roadmap (free, no promises)
See ROADMAP.md: verifiability (public seed, independent explorer,
CI, v0.2.0 release) -> outside miners/users -> small exchange with
real liquidity -> legal/audit (paid, only if traction justifies) ->
Coinbase only after that evidence exists.

## Risks
Tiny hashpower (51% attack), no audit, retarget quirk, no market,
regulatory uncertainty, founder concentration disclosed above.
